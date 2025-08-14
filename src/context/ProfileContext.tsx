
'use client';

import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';

type Profile = {
    username: string;
    email: string;
    avatar: string | null;
};

type ProfileContextType = {
    profile: Profile;
    updateProfile: (newProfile: Partial<Omit<Profile, 'email'>>) => void;
};

const ProfileContext = createContext<ProfileContextType | undefined>(undefined);

const defaultProfile: Profile = {
    username: 'Student',
    email: 'student@synergy.ed',
    avatar: 'https://placehold.co/128x128.png',
};

export const ProfileProvider = ({ children }: { children: ReactNode }) => {
    const [profile, setProfile] = useState<Profile>(() => {
        if (typeof window !== 'undefined') {
            try {
                const savedProfile = localStorage.getItem('userProfile');
                if (savedProfile) {
                    const parsed = JSON.parse(savedProfile);
                    // ensure email is not overwritten by localStorage for security
                    return { ...parsed, email: defaultProfile.email };
                }
            } catch (e) {
                console.error("Failed to parse profile from localStorage", e);
                return defaultProfile;
            }
        }
        return defaultProfile;
    });

    useEffect(() => {
        try {
            const profileToSave = { ...profile };
            // Do not save email to local storage
            delete (profileToSave as Partial<Profile>).email;
            localStorage.setItem('userProfile', JSON.stringify(profileToSave));
        } catch (e) {
            console.error("Failed to save profile to localStorage", e);
        }
    }, [profile]);

    const updateProfile = (newProfileData: Partial<Omit<Profile, 'email'>>) => {
        setProfile(prevProfile => ({ ...prevProfile, ...newProfileData }));
    };


    return (
        <ProfileContext.Provider value={{ profile, updateProfile }}>
            {children}
        </ProfileContext.Provider>
    );
};

export const useProfile = () => {
    const context = useContext(ProfileContext);
    if (context === undefined) {
        throw new Error('useProfile must be used within a ProfileProvider');
    }
    return context;
};
