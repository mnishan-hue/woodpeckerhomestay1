import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LogOut,
  Users,
  Calendar,
  Phone,
  MessageSquare,
  TrendingUp,
  Search,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  Clock,
  User,
  Inbox,
} from 'lucide-react';
import logoImg from '@assets/WhatsApp_Image_2026-06-01_at_1.02.03_AM_1780256908823.jpeg';

const SESSION_KEY = 'wp_admin_auth';
const ADMIN_USER = 'admin';
const ADMIN_PASS = 'admin@123';

interface Inquiry {
  id: number;
  name: string;
  phone: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  message?: string;
  createdAt: string | null;
}

function formatDate(d: string | null) {
  if (!d) return '—';
  return new Date(d).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
}

function nights(checkIn: string, checkOut: string) {
  try {
    const diff = new Date(checkOut).getTime() - new Date(checkIn).getTime();
    const n = Math.round(diff / 86400000);
    return n > 0 ? `${n}N` : '—';
  } catch {
    return '—';
  }
}

function thisWeekCount(inquiries: Inquiry[]) {
  const week = Date.now() - 7 * 86400000;
  return inquiries.filter((i) => i.createdAt && new Date(i.createdAt).getTime() > week).length;
}

export default function Admin() {
  const [authed, setAuthed] = useState(() => sessionStorage.getItem(SESSION_KEY) === '1');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [expanded, setExpanded] = useState<number | null>(null);

  // Note: there is no /inquiries GET endpoint in the API, so this query
  // never resolves with data — matching the original app's behavior.
  const { data: inquiries = [], isLoading } = useQuery<Inquiry[]>({
    queryKey: [`${import.meta.env.BASE_URL}api/inquiries`],
    enabled: authed,
  });

  function login(e: React.FormEvent) {
    e.preventDefault();
    if (username === ADMIN_USER && password === ADMIN_PASS) {
      sessionStorage.setItem(SESSION_KEY, '1');
      setAuthed(true);
      setError('');
    } else {
      setError('Invalid username or password.');
    }
  }

  function logout() {
    sessionStorage.removeItem(SESSION_KEY);
    setAuthed(false);
    setUsername('');
    setPassword('');
  }

  const filtered = inquiries.filter(
    (i) => i.name.toLowerCase().includes(search.toLowerCase()) || i.phone.includes(search),
  );

  if (!authed) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-4 woodpecker-gradient">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-md"
        >
          <div className="text-center mb-8">
            <img
              src={logoImg}
              alt="Logo"
              className="w-20 h-20 mx-auto rounded-full bg-white/10 p-1 mb-4 object-contain"
            />
            <h1 className="font-display text-3xl text-white mb-1">Admin Portal</h1>
            <p className="text-muted-foreground text-sm">The Woodpecker Homestay</p>
          </div>

          <div className="bg-card border border-white/10 rounded-3xl p-8 shadow-2xl">
            <form onSubmit={login} className="space-y-5">
              <div className="space-y-1.5">
                <label className="text-white/60 text-xs uppercase tracking-widest flex items-center gap-2">
                  <User className="w-3.5 h-3.5 text-accent" /> Username
                </label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="admin"
                  className="w-full bg-white/5 border border-white/10 focus:border-accent/50 rounded-xl h-12 text-white px-4 outline-none transition-colors text-sm"
                  autoComplete="username"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-white/60 text-xs uppercase tracking-widest flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-accent" /> Password
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-white/5 border border-white/10 focus:border-accent/50 rounded-xl h-12 text-white px-4 outline-none transition-colors text-sm"
                  autoComplete="current-password"
                />
              </div>

              {error && <p className="text-red-400 text-sm text-center">{error}</p>}

              <button
                type="submit"
                className="w-full bg-accent hover:bg-accent/80 text-white h-12 rounded-xl font-medium transition-all shadow-lg shadow-accent/10 mt-2"
              >
                Sign In
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    );
  }

  const totalGuests = inquiries.reduce((s, i) => s + (i.guests || 0), 0);

  return (
    <div className="min-h-screen bg-background text-foreground woodpecker-gradient">
      {/* Top bar */}
      <header className="bg-background/80 backdrop-blur-md border-b border-white/5 px-6 py-4 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3">
            <img src={logoImg} alt="Logo" className="w-9 h-9 rounded-full bg-white/10 p-0.5 object-contain" />
            <div>
              <span className="font-display text-lg text-white">The Woodpecker</span>
              <span className="text-accent text-xs ml-2 uppercase tracking-widest font-medium">Admin</span>
            </div>
          </div>
          <button
            onClick={logout}
            className="flex items-center gap-2 text-white/60 hover:text-white text-sm transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-10 space-y-10">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { icon: <Inbox className="w-5 h-5" />, label: 'Total Inquiries', value: inquiries.length, color: 'text-accent' },
            { icon: <TrendingUp className="w-5 h-5" />, label: 'This Week', value: thisWeekCount(inquiries), color: 'text-emerald-400' },
            { icon: <Users className="w-5 h-5" />, label: 'Total Guests', value: totalGuests, color: 'text-sky-400' },
            {
              icon: <Clock className="w-5 h-5" />,
              label: 'Latest',
              value: inquiries[0] ? formatDate(inquiries[0].createdAt) : '—',
              color: 'text-purple-400',
            },
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="bg-card border border-white/8 rounded-2xl p-5 space-y-3"
            >
              <div className={`${stat.color}`}>{stat.icon}</div>
              <div>
                <p className="text-2xl font-display text-white">{stat.value}</p>
                <p className="text-muted-foreground text-xs uppercase tracking-wider mt-0.5">{stat.label}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Inquiries table */}
        <div className="bg-card border border-white/8 rounded-3xl overflow-hidden">
          <div className="px-6 py-5 border-b border-white/5 flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
            <div>
              <h2 className="font-display text-xl text-white">Booking Inquiries</h2>
              <p className="text-muted-foreground text-sm mt-0.5">
                {filtered.length} of {inquiries.length} shown
              </p>
            </div>
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search by name or phone…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl h-10 pl-9 pr-4 text-white text-sm outline-none focus:border-accent/50 transition-colors"
              />
            </div>
          </div>

          {isLoading ? (
            <div className="py-20 text-center text-muted-foreground">Loading inquiries…</div>
          ) : filtered.length === 0 ? (
            <div className="py-20 text-center space-y-3">
              <Inbox className="w-10 h-10 text-white/20 mx-auto" />
              <p className="text-muted-foreground">No inquiries found.</p>
            </div>
          ) : (
            <div className="divide-y divide-white/5">
              {filtered.map((inq, idx) => (
                <motion.div
                  key={inq.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: idx * 0.03 }}
                  className="px-6 py-4 hover:bg-white/3 transition-colors"
                >
                  <div
                    className="flex flex-col md:flex-row md:items-center gap-4 cursor-pointer"
                    onClick={() => setExpanded(expanded === inq.id ? null : inq.id)}
                  >
                    <div className="w-10 h-10 rounded-full bg-accent/15 border border-accent/20 flex items-center justify-center text-accent font-display text-lg shrink-0">
                      {inq.name.charAt(0).toUpperCase()}
                    </div>

                    <div className="flex-1 min-w-0">
                      <p className="text-white font-medium truncate">{inq.name}</p>
                      <p className="text-muted-foreground text-xs mt-0.5">{formatDate(inq.createdAt)}</p>
                    </div>

                    <div className="hidden md:flex items-center gap-2 text-sm text-muted-foreground shrink-0">
                      <Phone className="w-3.5 h-3.5 text-accent" />
                      {inq.phone}
                    </div>

                    <div className="hidden md:flex items-center gap-2 text-sm text-muted-foreground shrink-0">
                      <Calendar className="w-3.5 h-3.5 text-accent" />
                      {inq.checkIn} → {inq.checkOut}
                      <span className="text-accent text-xs font-medium ml-1">{nights(inq.checkIn, inq.checkOut)}</span>
                    </div>

                    <div className="hidden md:flex items-center gap-2 text-sm text-muted-foreground shrink-0">
                      <Users className="w-3.5 h-3.5 text-accent" />
                      {inq.guests} guest{inq.guests !== 1 ? 's' : ''}
                    </div>

                    <a
                      href={`https://wa.me/${inq.phone.replace(/\D/g, '').replace(/^0/, '91')}?text=Hi%20${encodeURIComponent(inq.name)}%2C%20this%20is%20The%20Woodpecker%20Homestay.%20We%20received%20your%20booking%20inquiry%20and%20would%20like%20to%20confirm%20your%20stay!`}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#25D366]/10 border border-[#25D366]/20 text-[#25D366] text-xs font-medium hover:bg-[#25D366]/20 transition-all shrink-0"
                    >
                      <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-[#25D366]" xmlns="http://www.w3.org/2000/svg">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                      </svg>
                      Reply
                    </a>

                    <button className="text-white/30 hover:text-white/60 transition-colors shrink-0">
                      {expanded === inq.id ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </button>
                  </div>

                  <AnimatePresence>
                    {expanded === inq.id && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <div className="mt-4 ml-14 grid grid-cols-2 md:grid-cols-4 gap-4 pb-2">
                          <div className="bg-white/3 rounded-xl p-3">
                            <p className="text-muted-foreground text-xs uppercase tracking-wider mb-1">Phone</p>
                            <p className="text-white text-sm">{inq.phone}</p>
                          </div>
                          <div className="bg-white/3 rounded-xl p-3">
                            <p className="text-muted-foreground text-xs uppercase tracking-wider mb-1">Check-in</p>
                            <p className="text-white text-sm">{inq.checkIn || '—'}</p>
                          </div>
                          <div className="bg-white/3 rounded-xl p-3">
                            <p className="text-muted-foreground text-xs uppercase tracking-wider mb-1">Check-out</p>
                            <p className="text-white text-sm">{inq.checkOut || '—'}</p>
                          </div>
                          <div className="bg-white/3 rounded-xl p-3">
                            <p className="text-muted-foreground text-xs uppercase tracking-wider mb-1">Guests</p>
                            <p className="text-white text-sm">{inq.guests}</p>
                          </div>
                          {inq.message && (
                            <div className="col-span-2 md:col-span-4 bg-white/3 rounded-xl p-3">
                              <p className="text-muted-foreground text-xs uppercase tracking-wider mb-1 flex items-center gap-1.5">
                                <MessageSquare className="w-3 h-3" /> Special Requests
                              </p>
                              <p className="text-white/80 text-sm leading-relaxed">{inq.message}</p>
                            </div>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
