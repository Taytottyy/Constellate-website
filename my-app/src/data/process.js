// The engagement process. Edit it here only: the full How It Works page and the short
// version on the Home page both read from this file. `points` are the short bullets shown on Home.
export const PROCESS = {
  eyebrow: 'The Process',
  title: 'From application to lasting impact',
  intro:
    'Every engagement moves through the same four stages, with structure and mentorship guiding students and clients at each step.',
  steps: [
    { title: 'Apply & Get Matched', points: ['Students and organizations apply', 'Teams matched on skills and needs'], description: 'Students and organizations submit applications. We pair teams based on skills, interests, and project needs.' },
    { title: 'Scope the Challenge', points: ['Objectives and deliverables defined', 'A clear project timeline'], description: 'Consulting teams work with clients to define objectives, deliverables, and a clear project timeline.' },
    { title: 'Deliver Solutions', points: ['Research and recommendations', 'Presented to client leadership'], description: 'Teams conduct research, develop recommendations, and present actionable strategies to client leadership.' },
    { title: 'Create Lasting Impact', points: ['Clients put insights to work', 'Students gain real experience'], description: 'Clients implement insights while students gain real consulting experience and meaningful career development.' },
  ],
}

// Step numbers shown on both pages: 01, 02, ...
export const stepNumber = (i) => String(i + 1).padStart(2, '0')
