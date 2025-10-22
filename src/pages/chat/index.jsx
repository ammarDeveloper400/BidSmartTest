import React from "react";
import AppLayout from "../../components/Layout";
import PageMeta from "../../components/pageMetaData/PageMeta";
import ChatInterface from "./chat";

const ChatPage = () => {
  return (
    <div>
      <PageMeta title="Chat" />
      <AppLayout>
        <ChatInterface />
      </AppLayout>
    </div>
  );
};

export default ChatPage;
