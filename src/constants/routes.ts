export const routes = {
  // Auth routes
  LOGIN: 'Login',
  REGISTER: 'Register',
  
  // Main app routes
  HOME: 'Home',
  PROFILE: 'Profile',
} as const;

export type RouteName = typeof routes[keyof typeof routes];

