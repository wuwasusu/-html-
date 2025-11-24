// 定义请求函数
async function request(url, method = 'GET', data = {}) {
  const config = {
    baseUrl: 'http://192.168.1.107:5000', // 你的后端局域网地址
    requestTimeout: 5000
  };
  const fullUrl = `${config.baseUrl}${url}`;
  const options = {
    method,
    headers: {
      'Content-Type': 'application/json',
      'X-API-Key': '6c7cbad6-0e8f-4130-a358-de62f2b76f3b' // 传感器对应的API Key
    }
  };
  if (method === 'POST') {
    options.body = JSON.stringify(data);
  } else if (method === 'GET') {
    const params = new URLSearchParams(data).toString();
    fullUrl += params ? `?${params}` : '';
  }
  try {
    const response = await fetch(fullUrl, options);
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    console.error('请求错误:', error);
    throw error;
  }
}

// 调用传感器心跳接口
async function sendSensorHeartbeat() {
  try {
    const response = await request('/sensor_heartbeat', 'POST', { sensor_id: 'sensor_002' });
    console.log('心跳发送成功：', response);
  } catch (error) {
    console.error('心跳发送失败：', error.message);
  }
}

// 执行调用
sendSensorHeartbeat();



// 调用历史数据查询接口，获取 sensor_002 某时间段的厚度数据
async function getHistoryData() {
  try {
    const response = await request(
      '/get_history_chart_data', // 后端历史数据接口路径
      'GET', // 请求方法（查询是 GET）
      { 
        start_time: '2025-11-24 10:00:00', // 查询起始时间
        end_time: '2025-11-24 12:00:00', // 查询结束时间
        sensor_id: 'sensor_002' // 传感器ID
      }
    );
    console.log('历史数据查询成功：', response);
    // 成功后可从 response.data 中获取 times（时间列表）、thicknesses（厚度列表），用于前端图表展示
  } catch (error) {
    console.error('历史数据查询失败：', error.message);
  }
}

// 执行调用
getHistoryData();