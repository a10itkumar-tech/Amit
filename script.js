const state = {
  connected: false,
  baseUrl: 'https://api.rainmaker.espressif.com',
  authToken: '',
  devices: {
    'light-living-room': { type: 'light', power: false },
    'light-bedroom': { type: 'light', power: false },
    'fan-main-hall': { type: 'fan', power: false, speed: 3 },
  },
};

const activityLog = document.getElementById('activityLog');
const connectionMessage = document.getElementById('connectionMessage');
const baseUrlInput = document.getElementById('baseUrl');
const authTokenInput = document.getElementById('authToken');
const connectBtn = document.getElementById('connectBtn');
const fanSpeedInput = document.getElementById('fanSpeed');
const fanSpeedValue = document.getElementById('fanSpeedValue');
const toggles = document.querySelectorAll('.device-toggle');

class RainMakerClient {
  constructor() {
    this.baseUrl = state.baseUrl;
    this.authToken = state.authToken;
  }

  configure({ baseUrl, authToken }) {
    this.baseUrl = baseUrl;
    this.authToken = authToken;
  }

  async connect() {
    if (!this.authToken.trim()) {
      throw new Error('An ESP RainMaker access token is required.');
    }

    await this.simulateNetwork();
    return {
      ok: true,
      message: `Connected to ${this.baseUrl}`,
    };
  }

  async updateDevice(deviceId, payload) {
    await this.simulateNetwork();

    return {
      ok: true,
      endpoint: `${this.baseUrl}/v1/user/nodes/params`,
      deviceId,
      payload,
    };
  }

  simulateNetwork() {
    return new Promise((resolve) => {
      window.setTimeout(resolve, 320);
    });
  }
}

const rainMakerClient = new RainMakerClient();

const appendLog = (message) => {
  const entry = document.createElement('li');
  entry.textContent = `${new Date().toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  })} — ${message}`;
  activityLog.prepend(entry);
};

const syncFormState = () => {
  state.baseUrl = baseUrlInput.value.trim() || 'https://api.rainmaker.espressif.com';
  state.authToken = authTokenInput.value.trim();
  rainMakerClient.configure({
    baseUrl: state.baseUrl,
    authToken: state.authToken,
  });
};

connectBtn.addEventListener('click', async () => {
  syncFormState();
  connectBtn.disabled = true;
  connectBtn.textContent = 'Connecting...';

  try {
    const result = await rainMakerClient.connect();
    state.connected = true;
    connectionMessage.textContent = `${result.message}. Ready to control lights and fan.`;
    appendLog('ESP RainMaker backend connected successfully.');
  } catch (error) {
    state.connected = false;
    connectionMessage.textContent = error.message;
    appendLog(`Connection failed: ${error.message}`);
  } finally {
    connectBtn.disabled = false;
    connectBtn.textContent = 'Connect backend';
  }
});

const sendDeviceUpdate = async (deviceId, payload) => {
  state.devices[deviceId] = {
    ...state.devices[deviceId],
    ...payload,
  };

  if (!state.connected) {
    appendLog(
      `Updated ${deviceId} locally. Connect to ESP RainMaker to send the command to the cloud.`,
    );
    return;
  }

  const result = await rainMakerClient.updateDevice(deviceId, payload);
  appendLog(`Synced ${result.deviceId} to ${result.endpoint} with ${JSON.stringify(payload)}.`);
};

toggles.forEach((toggle) => {
  toggle.addEventListener('change', async (event) => {
    const { deviceId } = event.target.dataset;
    const power = event.target.checked;
    await sendDeviceUpdate(deviceId, { power });
  });
});

fanSpeedInput.addEventListener('input', async (event) => {
  const speed = Number(event.target.value);
  fanSpeedValue.textContent = String(speed);
  await sendDeviceUpdate('fan-main-hall', { speed });
});

appendLog('Smart Vision IT Solution dashboard is ready.');
