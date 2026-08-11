import { BadgeCheck, Mail, ShieldAlert, User as UserIcon } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

export default function AccountPage() {
  const { user } = useAuth()

  if (!user) return null

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-900">Mon compte</h1>
      <p className="mt-1 text-sm text-slate-500">Informations de votre profil.</p>

      <div className="mt-6 max-w-lg rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-3">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-100 text-brand-700">
            <UserIcon size={20} />
          </span>
          <div>
            <p className="text-lg font-semibold text-slate-900">{user.full_name}</p>
            <p className="flex items-center gap-1 text-sm text-slate-500">
              <Mail size={13} /> {user.email}
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-2 border-t border-slate-100 pt-4">
          <span
            className={`flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium ${
              user.is_verified ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'
            }`}
          >
            <BadgeCheck size={13} />
            {user.is_verified ? 'Email vérifié' : 'Email non vérifié'}
          </span>
          <span
            className={`flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium ${
              user.is_active ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-500'
            }`}
          >
            <ShieldAlert size={13} />
            {user.is_active ? 'Compte actif' : 'Compte désactivé'}
          </span>
        </div>

        {user.created_at && (
          <p className="mt-4 text-xs text-slate-400">
            Membre depuis le {new Date(user.created_at).toLocaleDateString('fr-FR')}
          </p>
        )}
      </div>
    </div>
  )
}
