import io from 'socket.io-client';

const SOCKET_URL = process.env.REACT_APP_SOCKET_URL || 'http://localhost:5000';

let socket = null;

export const connectSocket = (userId) => {
  if (socket?.connected) {
    return socket;
  }

  socket = io(SOCKET_URL, {
    auth: {
      token: localStorage.getItem('token')
    }
  });

  socket.on('connect', () => {
    console.log('Connected to socket server');
    socket.emit('user:online', userId);
  });

  socket.on('disconnect', () => {
    console.log('Disconnected from socket server');
  });

  return socket;
};

export const disconnectSocket = () => {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
};

export const getSocket = () => socket;

export const emitLocationUpdate = (data) => {
  if (socket?.connected) {
    socket.emit('location:update', data);
  }
};

export const emitMessage = (data) => {
  if (socket?.connected) {
    socket.emit('message:send', data);
  }
};

export const onLocationUpdate = (callback) => {
  if (socket) {
    socket.on('location:updated', callback);
  }
};

export const onMessageReceived = (callback) => {
  if (socket) {
    socket.on('message:received', callback);
  }
};

export const onUserStatus = (callback) => {
  if (socket) {
    socket.on('user:status', callback);
  }
};

export default socket;
