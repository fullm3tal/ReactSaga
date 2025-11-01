import React from 'react';

import { ProfilePage } from './ProfilePages';

export type ProfilePagerContextType = {
  // Navigate using the ProfilePage enum to a named page.
  goToPage: (page: ProfilePage) => void;
};

export const ProfilePagerContext = React.createContext<ProfilePagerContextType>({
  goToPage: () => {},
});

export const useProfilePager = () => React.useContext(ProfilePagerContext);
