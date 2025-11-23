import React, { useState } from 'react';
import { User, ChatContact } from '../types';
import { Search, Send, MoreVertical, Phone, Video, ChevronLeft } from 'lucide-react';

interface DirectMessagesProps {
    currentUser: User;
}

const MOCK_CONTACTS: ChatContact[] = [
    {
        user: {
            id: 'u2',
            name: 'प्रिया केसी',
            handle: 'priya_travels',
            avatarUrl: 'https://picsum.photos/id/65/200/200',
            isVerified: true,
            following: []
        },
        lastMessage: 'भोलि भेट्ने होइन त?',
        unread: 2
    },
    {
        user: {
            id: 'u3',
            name: 'काठमाडौँ फुडी',
            handle: 'ktm_eats',
            avatarUrl: 'https://picsum.photos/id/76/200/200',
            following: []
        },
        lastMessage: 'त्यो क्याफेको नाम के हो?',
        unread: 0
    },
    {
        user: {
            id: 'u4',
            name: 'राम थापा',
            handle: 'ram_hikes',
            avatarUrl: 'https://picsum.photos/id/88/200/200',
            following: []
        },
        lastMessage: 'तस्बिरहरू पठाउनुहोस् न।',
        unread: 0
    }
];

const DirectMessages: React.FC<DirectMessagesProps> = ({ currentUser }) => {
    const [selectedContact, setSelectedContact] = useState<ChatContact | null>(null);
    const [messageInput, setMessageInput] = useState('');
    const [chatHistory, setChatHistory] = useState<{senderId: string, text: string}[]>([
        { senderId: 'u2', text: 'नमस्ते! सञ्चै हुनुहुन्छ?' },
        { senderId: currentUser.id, text: 'नमस्ते प्रिया, म ठिक छु। तिमी नि?' },
        { senderId: 'u2', text: 'भोलि भेट्ने होइन त?' },
    ]);

    const handleSendMessage = (e: React.FormEvent) => {
        e.preventDefault();
        if (!messageInput.trim()) return;
        setChatHistory([...chatHistory, { senderId: currentUser.id, text: messageInput }]);
        setMessageInput('');
    };

    return (
        <div className="flex h-[calc(100vh-6rem)] bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-800 overflow-hidden">
            {/* Contacts List */}
            <div className={`w-full md:w-80 border-r border-gray-200 dark:border-gray-800 flex flex-col ${selectedContact ? 'hidden md:flex' : 'flex'}`}>
                <div className="p-4 border-b border-gray-200 dark:border-gray-800">
                    <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">सन्देशहरू</h2>
                    <div className="relative">
                        <input 
                            type="text" 
                            placeholder="साथी खोज्नुहोस्..." 
                            className="w-full pl-9 pr-4 py-2 bg-gray-100 dark:bg-gray-800 dark:text-white border-none rounded-lg text-sm focus:ring-1 focus:ring-blue-500"
                        />
                        <Search className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
                    </div>
                </div>
                <div className="flex-1 overflow-y-auto">
                    {MOCK_CONTACTS.map((contact) => (
                        <div 
                            key={contact.user.id} 
                            onClick={() => setSelectedContact(contact)}
                            className={`flex items-center p-4 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors ${selectedContact?.user.id === contact.user.id ? 'bg-blue-50 dark:bg-gray-800' : ''}`}
                        >
                            <div className="relative">
                                <img src={contact.user.avatarUrl} alt={contact.user.name} className="w-12 h-12 rounded-full object-cover" />
                                {contact.unread > 0 && (
                                    <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full">
                                        {contact.unread}
                                    </span>
                                )}
                            </div>
                            <div className="ml-3 flex-1 overflow-hidden">
                                <div className="flex justify-between items-baseline">
                                    <h3 className="font-semibold text-gray-900 dark:text-white truncate">{contact.user.name}</h3>
                                    <span className="text-xs text-gray-400">२ मिनेट</span>
                                </div>
                                <p className={`text-sm truncate ${contact.unread > 0 ? 'font-semibold text-gray-800 dark:text-gray-200' : 'text-gray-500 dark:text-gray-400'}`}>
                                    {contact.lastMessage}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Chat Area */}
            {selectedContact ? (
                <div className="flex-1 flex flex-col h-full">
                    {/* Chat Header */}
                    <div className="p-4 border-b border-gray-200 dark:border-gray-800 flex justify-between items-center bg-white dark:bg-gray-900">
                        <div className="flex items-center">
                            <button onClick={() => setSelectedContact(null)} className="md:hidden mr-3 text-gray-500 flex items-center">
                                <ChevronLeft className="w-6 h-6" />
                                <span className="text-sm font-medium">फर्कनुहोस्</span>
                            </button>
                            <img src={selectedContact.user.avatarUrl} alt={selectedContact.user.name} className="w-10 h-10 rounded-full" />
                            <div className="ml-3">
                                <h3 className="font-bold text-gray-900 dark:text-white">{selectedContact.user.name}</h3>
                                <span className="text-xs text-green-500 flex items-center">● अनलाइन</span>
                            </div>
                        </div>
                        <div className="flex space-x-4 text-gray-500 dark:text-gray-400">
                            <Phone className="w-5 h-5 cursor-pointer hover:text-blue-500" />
                            <Video className="w-5 h-5 cursor-pointer hover:text-blue-500" />
                            <MoreVertical className="w-5 h-5 cursor-pointer" />
                        </div>
                    </div>

                    {/* Chat History */}
                    <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50 dark:bg-gray-950">
                        {chatHistory.map((msg, idx) => {
                            const isMe = msg.senderId === currentUser.id;
                            return (
                                <div key={idx} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                                    <div className={`max-w-[70%] px-4 py-2 rounded-2xl text-sm ${isMe ? 'bg-blue-600 text-white rounded-br-none' : 'bg-white dark:bg-gray-800 dark:text-gray-200 border border-gray-200 dark:border-gray-700 rounded-bl-none'}`}>
                                        {msg.text}
                                    </div>
                                </div>
                            )
                        })}
                    </div>

                    {/* Input Area */}
                    <div className="p-4 bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800">
                        <form onSubmit={handleSendMessage} className="flex items-center space-x-2">
                            <input 
                                type="text" 
                                value={messageInput}
                                onChange={(e) => setMessageInput(e.target.value)}
                                placeholder="सन्देश लेख्नुहोस्..." 
                                className="flex-1 bg-gray-100 dark:bg-gray-800 dark:text-white border-none rounded-full px-4 py-2 focus:ring-1 focus:ring-blue-500"
                            />
                            <button type="submit" className="p-2 bg-blue-600 text-white rounded-full hover:bg-blue-700">
                                <Send className="w-5 h-5" />
                            </button>
                        </form>
                    </div>
                </div>
            ) : (
                <div className="hidden md:flex flex-1 flex-col items-center justify-center text-gray-400 dark:text-gray-600 p-8 text-center bg-gray-50 dark:bg-gray-950">
                    <div className="w-24 h-24 bg-gray-200 dark:bg-gray-800 rounded-full flex items-center justify-center mb-4">
                        <Send className="w-10 h-10 text-gray-400" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-700 dark:text-gray-300">आफ्नो सन्देशहरू यहाँ हेर्नुहोस्</h3>
                    <p className="mt-2">कुराकानी सुरु गर्न बायाँपट्टी रहेको साथी छान्नुहोस्।</p>
                </div>
            )}
        </div>
    );
};

export default DirectMessages;