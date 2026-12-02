import { FlaskIcon, LineChartIcon, MegaphoneIcon, PackageIcon } from '../components/Icons'

// The four practices. Edit them here only: the Services page flip cards and the short
// version on the Home page both read from this file. `points` are the short bullets shown on Home.
export const SERVICES = {
  eyebrow: 'Our Practices',
  title: 'What we offer',
  intro: 'Tap a card to see what each practice covers.',
  items: [
    { Icon: LineChartIcon, title: 'Management', points: ['Strategic planning', 'Competitive positioning', 'Organizational design'], description: 'Strategic planning, competitive positioning, and organizational design to help teams scale with clarity.' },
    { Icon: MegaphoneIcon, title: 'Marketing', points: ['Brand positioning', 'Audience targeting', 'Go-to-market plans'], description: 'Brand positioning, audience targeting, and go-to-market plans tailored to resource-constrained teams.' },
    { Icon: PackageIcon, title: 'Product', points: ['Product strategy', 'User research', 'Roadmap development'], description: 'Product strategy, user research, and roadmap development to turn ideas into offerings customers love.' },
    { Icon: FlaskIcon, title: 'Research & Operations', points: ['Market analysis', 'Workflow optimization', 'Data-driven insights'], description: 'Market analysis, workflow optimization, and data-driven insights that improve efficiency and decisions.' },
  ],
}
