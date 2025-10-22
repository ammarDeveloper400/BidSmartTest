export const API_BASE_URL = import.meta.env.VITE_REACT_APP_API_BASE_URL;
export const API_BASE_URL_VALUE_CORE = import.meta.env.VITE_REACT_APP_API_BASE_URL_VALUE_CORE;

export const SESSION = API_BASE_URL + "tracevault/sessions";

// export const UPLOAD_PDF_FILE = API_BASE_URL + 'tracevault/files/upload';
// export const SINGLE_FILE = API_BASE_URL + 'tracevault/files';
// export const SESSION_FILES = (sessionId) => API_BASE_URL + `/tracevault/sessions/${sessionId}/files`;
// export const UPDATE_FILE = (file_id) => API_BASE_URL + `/tracevault/files/${file_id}`;

export const UPLOAD_PDF_FILE = API_BASE_URL_VALUE_CORE + "api/v1/upload";
export const GET_FILE_BY_ID = (file_id) => API_BASE_URL_VALUE_CORE + `api/v1/file/${file_id}`;
export const UPDATE_FILE = (file_id) => API_BASE_URL_VALUE_CORE + `api/v1/file/${file_id}`;
export const SIGNUP = API_BASE_URL_VALUE_CORE + "api/v1/auth/signup";
export const LOGIN = API_BASE_URL_VALUE_CORE + "api/v1/auth/login";
export const LOGIN_AS_GUEST = API_BASE_URL_VALUE_CORE + "api/v1/auth/guest-login";
export const EXPORT_PDF = (session_id) => API_BASE_URL_VALUE_CORE + `api/v1/download-report/${session_id}`;
// export const GET_SESSION_FILE = (user_id) => API_BASE_URL_VALUE_CORE + `api/v1/users/${user_id}/files`;
export const AI_CHAT = API_BASE_URL_VALUE_CORE + 'api/v1/construction-ai/chat';
export const CHAT_HISTORY = (chat_id) => API_BASE_URL_VALUE_CORE + `api/v1/construction-ai/chats/${chat_id}/history`;

export const USER_CHATS = API_BASE_URL_VALUE_CORE + 'api/v1/construction-ai/chats';
export const DELETE_CHAT = (chat_id) => API_BASE_URL_VALUE_CORE + `api/v1/construction-ai/chats/${chat_id}`;
export const Rename_Chat = (chat_id) => API_BASE_URL_VALUE_CORE + `api/v1/construction-ai/chats/${chat_id}/name`;
export const FEEDBACK = API_BASE_URL_VALUE_CORE + 'api/v1/construction-ai/feedback';