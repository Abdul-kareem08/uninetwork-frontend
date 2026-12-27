
import React, { useState, useEffect, useRef } from 'react';
import { Client } from '@stomp/stompjs';
import SockJS from 'sockjs-client';

import './Messages.css';

import { useAuth } from '../../auth/AuthContext';

import { getStudentTeams } from '../../../api/teamApi';
import {
  getTeamMessages,
  sendTeamMessage
} from '../../../api/messageApi';

function Messages() {
  const { user, loading: authLoading } = useAuth();
  const userId = user?.userId;

  const [teams, setTeams] = useState([]);
  const [selectedTeam, setSelectedTeam] = useState(null);
  const [messages, setMessages] = useState([]);
  const [message, setMessage] = useState('');
  const [search, setSearch] = useState('');

  const [loadingTeams, setLoadingTeams] = useState(true);
  const [loadingMessages, setLoadingMessages] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');

  const stompClientRef = useRef(null);
  const messagesEndRef = useRef(null);

  // Load student's teams
  useEffect(() => {
    if (authLoading) return;

    if (!userId) {
      setError('Please login again. User information was not found.');
      setLoadingTeams(false);
      return;
    }

    let cancelled = false;

    const loadTeams = async () => {
      try {
        setLoadingTeams(true);
        setError('');

        const data = await getStudentTeams(userId);

        if (cancelled) return;

        setTeams(data);

        const firstAvailableTeam = data.find(
          team => team.chatEnabled
        );

        if (firstAvailableTeam) {
          setSelectedTeam(firstAvailableTeam);
        }
      } catch (err) {
        console.error('Error loading teams:', err);

        if (!cancelled) {
          setError(
            err.response?.data?.message ||
            'Unable to load your teams.'
          );
        }
      } finally {
        if (!cancelled) {
          setLoadingTeams(false);
        }
      }
    };

    loadTeams();

    return () => {
      cancelled = true;
    };
  }, [userId, authLoading]);

  // Load messages when selected team changes
  useEffect(() => {
    if (!selectedTeam || !userId || !selectedTeam.chatEnabled) {
      setMessages([]);
      setLoadingMessages(false);
      return;
    }

    let cancelled = false;

    const loadMessages = async () => {
      try {
        setLoadingMessages(true);
        setError('');

        const data = await getTeamMessages(
          selectedTeam.teamId,
          userId
        );

        if (!cancelled) {
          setMessages(data);
        }
      } catch (err) {
        console.error('Error loading messages:', err);

        if (!cancelled) {
          setError(
            err.response?.data?.message ||
            'Unable to load messages.'
          );
        }
      } finally {
        if (!cancelled) {
          setLoadingMessages(false);
        }
      }
    };

    loadMessages();

    return () => {
      cancelled = true;
    };
  }, [selectedTeam?.teamId, selectedTeam?.chatEnabled, userId]);

  // Connect to WebSocket for selected team
  useEffect(() => {
    if (!selectedTeam || !selectedTeam.chatEnabled || !userId) {
      return;
    }

    const client = new Client({
      webSocketFactory: () => new SockJS('http://localhost:8080/ws'),

      reconnectDelay: 5000,

      onConnect: () => {
        client.subscribe(
          `/topic/team/${selectedTeam.teamId}`,
          frame => {
            const incomingMessage = JSON.parse(frame.body);

            setMessages(previousMessages => {
              const alreadyExists = previousMessages.some(
                item => item.id === incomingMessage.id
              );

              if (alreadyExists) {
                return previousMessages;
              }

              return [...previousMessages, incomingMessage];
            });
          }
        );
      },

      onStompError: frame => {
        console.error(
          'WebSocket error:',
          frame.headers['message']
        );
      },

      onWebSocketError: event => {
        console.error('WebSocket connection error:', event);
      }
    });

    stompClientRef.current = client;
    client.activate();

    return () => {
      client.deactivate();
      stompClientRef.current = null;
    };
  }, [selectedTeam?.teamId, selectedTeam?.chatEnabled, userId]);

  // Automatically scroll to latest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: 'smooth'
    });
  }, [messages]);

  // Send message
  const handleSendMessage = async e => {
    e.preventDefault();

    if (
      !userId ||
      !message.trim() ||
      !selectedTeam ||
      !selectedTeam.chatEnabled ||
      sending
    ) {
      return;
    }

    try {
      setSending(true);
      setError('');

      await sendTeamMessage(
        selectedTeam.teamId,
        userId,
        message.trim()
      );

      setMessage('');
    } catch (err) {
      console.error('Error sending message:', err);

      setError(
        err.response?.data?.message ||
        'Failed to send message. Please try again.'
      );
    } finally {
      setSending(false);
    }
  };

  // Search teams
  const filteredTeams = teams.filter(team =>
    (team.projectTitle || '')
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const formatTime = dateValue => {
    if (!dateValue) return '';

    return new Date(dateValue).toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getLastMessage = teamId => {
    if (selectedTeam?.teamId === teamId && messages.length > 0) {
      return messages[messages.length - 1].content;
    }

    return 'Open conversation to view messages';
  };

  const handleSelectTeam = team => {
    setSelectedTeam(team);
    setMessages([]);
    setError('');
  };

  if (authLoading) {
    return (
      <div className="messages-page">
        <p className="text-center">Checking your account...</p>
      </div>
    );
  }

  return (
    <div className="messages-page">

      {/* PAGE HEADER */}
      <div className="messages-header">
        <div>
          <h2>Messages</h2>
          <p>
            Communicate privately with your project teams.
          </p>
        </div>

        <div className="messages-security">
          <i className="bi bi-shield-lock"></i>
          Private Conversations
        </div>
      </div>

      {/* ERROR */}
      {error && (
        <div className="alert alert-danger">
          {error}
        </div>
      )}

      {/* CHAT CONTAINER */}
      <div className="messages-container">

        {/* TEAM SIDEBAR */}
        <div className="conversation-sidebar">

          <div className="conversation-title">
            <h5>Team Conversations</h5>
            <span>{teams.length}</span>
          </div>

          <div className="conversation-search">
            <i className="bi bi-search"></i>

            <input
              type="text"
              placeholder="Search teams..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>

          <div className="conversation-list">

            {loadingTeams ? (
              <div className="empty-conversations">
                <div className="spinner-border spinner-border-sm"></div>
                <p>Loading teams...</p>
              </div>
            ) : filteredTeams.length > 0 ? (
              filteredTeams.map(team => (
                <div
                  key={team.teamId}
                  className={`conversation-item ${
                    selectedTeam?.teamId === team.teamId
                      ? 'selected'
                      : ''
                  }`}
                  onClick={() => handleSelectTeam(team)}
                >

                  <div className="conversation-avatar">
                    <i className="bi bi-people-fill"></i>
                  </div>

                  <div className="conversation-info">

                    <div className="conversation-top">
                      <h6>{team.projectTitle}</h6>
                    </div>

                    <div className="conversation-bottom">
                      <p>
                        {getLastMessage(team.teamId)}
                      </p>
                    </div>

                    <span className="conversation-type">
                      {team.currentMembers} Members
                      {' • '}
                      {team.chatEnabled
                        ? 'Chat Active'
                        : 'Chat Locked'}
                    </span>

                  </div>
                </div>
              ))
            ) : (
              <div className="empty-conversations">
                <i className="bi bi-chat-square"></i>
                <p>No teams found.</p>
              </div>
            )}

          </div>
        </div>

        {/* CHAT AREA */}
        <div className="chat-area">

          {selectedTeam ? (
            <>

              {/* CHAT HEADER */}
              <div className="chat-header">

                <div className="chat-user-info">

                  <div className="chat-avatar">
                    <i className="bi bi-people-fill"></i>
                  </div>

                  <div>
                    <h5>{selectedTeam.projectTitle}</h5>

                    <p>
                      {selectedTeam.currentMembers} of{' '}
                      {selectedTeam.teamSize} Team Members
                    </p>
                  </div>

                </div>

                <div className="chat-header-actions">
                  <span className="private-label">
                    <i className="bi bi-lock-fill"></i>
                    Private Team
                  </span>
                </div>

              </div>

              {/* PROJECT INFORMATION */}
              <div className="chat-project-info">
                <i className="bi bi-folder2-open"></i>

                <span>
                  Your role:{' '}
                  <strong>{selectedTeam.teamRole}</strong>
                </span>
              </div>

              {/* CHAT MESSAGES */}
              <div className="chat-messages">

                {!selectedTeam.chatEnabled ? (
                  <div className="no-chat-selected">
                    <i className="bi bi-lock"></i>

                    <h4>Team Chat Locked</h4>

                    <p>
                      Chat will become available when all required
                      team members have joined.
                    </p>
                  </div>
                ) : loadingMessages ? (
                  <div className="no-chat-selected">
                    <div className="spinner-border"></div>
                    <p>Loading messages...</p>
                  </div>
                ) : messages.length > 0 ? (
                  <>
                    <div className="chat-date">
                      <span>Conversation Messages</span>
                    </div>

                    {messages.map(msg => {
                      const own = Number(msg.senderId) === Number(userId);

                      return (
                        <div
                          key={msg.id}
                          className={`message-row ${
                            own
                              ? 'own-message'
                              : 'received-message'
                          }`}
                        >

                          {!own && (
                            <div className="message-avatar">
                              {(msg.senderName || '?').charAt(0)}
                            </div>
                          )}

                          <div className="message-content">

                            {!own && (
                              <small className="message-sender">
                                {msg.senderName}
                              </small>
                            )}

                            <div className="message-bubble">
                              {msg.content}
                            </div>

                            <small className="message-time">
                              {formatTime(msg.sentAt)}
                            </small>

                          </div>
                        </div>
                      );
                    })}
                  </>
                ) : (
                  <div className="no-chat-selected">
                    <i className="bi bi-chat-dots"></i>

                    <h4>No messages yet</h4>

                    <p>
                      Start the conversation with your team.
                    </p>
                  </div>
                )}

                <div ref={messagesEndRef}></div>
              </div>

              {/* MESSAGE INPUT */}
              {selectedTeam.chatEnabled && (
                <form
                  className="message-input-area"
                  onSubmit={handleSendMessage}
                >

                  <input
                    type="text"
                    placeholder="Write your message..."
                    value={message}
                    onChange={e => setMessage(e.target.value)}
                    disabled={sending}
                  />

                  <button
                    type="submit"
                    disabled={!message.trim() || sending}
                  >
                    <i className="bi bi-send-fill"></i>
                    {sending ? 'Sending...' : 'Send'}
                  </button>

                </form>
              )}

            </>
          ) : (
            <div className="no-chat-selected">
              <i className="bi bi-chat-dots"></i>

              <h4>
                {loadingTeams
                  ? 'Loading your teams...'
                  : 'Select a team conversation'}
              </h4>

              <p>
                Choose a team to view its messages.
              </p>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}

export default Messages;
