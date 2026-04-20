import { db } from './firebase';
import { doc, setDoc } from 'firebase/firestore';
import { UserProfile } from '../src/types';

export const initializeLeadArchitect = async () => {
    const leadArchitect: UserProfile = {
        id: 'architect-001',
        name: 'Lead Software Architect',
        email: 'architect@sil.ltd',
        organization: 'SIL Ltd',
        position: 'Lead Software Architect',
        tier: 'ENTERPRISE',
        role: 'ARCHITECT',
        permissions: ['read:docs', 'write:docs', 'read:api', 'write:api', 'read:logs'],
        isArchitect: true,
        status: 'ACTIVE',
        isWhitelisted: true,
        isNINVerified: true
    };

    try {
        await setDoc(doc(db, 'users', leadArchitect.id), leadArchitect);
        console.log('Lead Software Architect initialized successfully.');
    } catch (error) {
        console.error('Error initializing Lead Software Architect:', error);
    }
};
