import { BadgeCheck } from 'lucide-react'
export const Field = ({ label, children }) => <label className="label block">{label}{children}</label>
export const Verified = ({ on }) => on
  ? <span className="flex items-center gap-1 text-sm text-ok"><BadgeCheck size={15} />Verified (demo)</span>
  : <span className="block text-sm text-steel">Not verified</span>
export const Empty = ({ children }) => <div className="panel text-center text-steel">{children}</div>
