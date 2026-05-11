const flows = require("../flows/miramonti.json");

function handleFlow(message) {

  const lower = message.toLowerCase();

  for (const keyword in flows) {

    if (lower.includes(keyword)) {
      return flows[keyword];
    }
  }

  return null;
}

module.exports = handleFlow;
