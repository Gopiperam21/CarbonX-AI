let connected = false;

const setConnected = (value) => {
  connected = value;
};

const isConnected = () => connected;

module.exports = { setConnected, isConnected };