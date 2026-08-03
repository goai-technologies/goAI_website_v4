import githubLogo from "../assets/integrations/github.svg";
import jiraLogo from "../assets/integrations/jira.svg";
import confluenceLogo from "../assets/integrations/confluence.svg";
import oktaLogo from "../assets/integrations/okta.svg";
import slackLogo from "../assets/integrations/slack.svg";
import sonarqubeLogo from "../assets/integrations/sonarqube.svg";
import servicenowLogo from "../assets/integrations/servicenow.svg";
import microsoftCopilotLogo from "../assets/integrations/microsoft-copilot.svg";
import cursorLogo from "../assets/integrations/cursor.svg";
import chatgptLogo from "../assets/integrations/chatgpt.svg";
import claudeLogo from "../assets/integrations/claude.svg";
import geminiLogo from "../assets/integrations/gemini.svg";

export const INTEGRATION_ITEMS = [
  { name: "GitHub Enterprise", logo: githubLogo },
  { name: "Jira Cloud", logo: jiraLogo },
  { name: "Confluence", logo: confluenceLogo },
  { name: "Okta", logo: oktaLogo },
  { name: "Slack", logo: slackLogo },
  { name: "SonarQube", logo: sonarqubeLogo },
  { name: "ServiceNow", logo: servicenowLogo },
  { name: "Copilot", logo: microsoftCopilotLogo },
  { name: "Cursor", logo: cursorLogo },
  { name: "OpenAI", logo: chatgptLogo },
  { name: "Claude", logo: claudeLogo },
  { name: "Gemini", logo: geminiLogo },
] as const;
