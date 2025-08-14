
'use client';

import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';

type Message = {
    role: 'user' | 'assistant';
    content: string;
};

type Chat = {
    id: string;
    title: string;
    messages: Message[];
};

type ChatHistoryContextType = {
    history: Chat[];
    addHistory: (title: string, messages: Message[]) => string;
    updateHistory: (id: string, messages: Message[]) => void;
    deleteHistory: (id: string) => void;
    getHistory: (id: string) => Chat | undefined;
};

const ChatHistoryContext = createContext<ChatHistoryContextType | undefined>(undefined);

const generateId = () => `chat_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

export const ChatHistoryProvider = ({ children }: { children: ReactNode }) => {
    const [history, setHistory] = useState<Chat[]>(() => {
        if (typeof window !== 'undefined') {
            const savedHistory = localStorage.getItem('chatHistory');
            return savedHistory ? JSON.parse(savedHistory) : [];
        }
        return [];
    });

    useEffect(() => {
        localStorage.setItem('chatHistory', JSON.stringify(history));
    }, [history]);

    const addHistory = (title: string, messages: Message[]): string => {
        const newId = generateId();
        const newChat: Chat = { id: newId, title, messages };
        setHistory(prevHistory => [newChat, ...prevHistory]);
        return newId;
    };

    const updateHistory = (id: string, messages: Message[]) => {
        setHistory(prevHistory =>
            prevHistory.map(chat =>
                chat.id === id ? { ...chat, messages } : chat
            )
        );
    };

    const deleteHistory = (id: string) => {
        setHistory(prevHistory => prevHistory.filter(chat => chat.id !== id));
    };

    const getHistory = (id: string): Chat | undefined => {
        return history.find(chat => chat.id === id);
    };

    return (
        <ChatHistoryContext.Provider value={{ history, addHistory, updateHistory, deleteHistory, getHistory }}>
            {children}
        </ChatHistoryContext.Provider>
    );
};

export const useChatHistory = () => {
    const context = useContext(ChatHistoryContext);
    if (context === undefined) {
        throw new Error('useChatHistory must be used within a ChatHistoryProvider');
    }
    return context;
};
