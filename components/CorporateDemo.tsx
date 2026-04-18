
import React from 'react';
import { useAppContext } from '../contexts/AppContext';

export const CorporateDemo: React.FC = () => {
  const { t } = useAppContext();

  // Mock Data for the Dashboard
  const teamMembers = [
    { id: 1, name: 'Azad Sherwani', email: 'azad@company.com', role: 'admin', status: 'active', checks: 1240 },
    { id: 2, name: 'Dilan Jaf', email: 'dilan@company.com', role: 'editor', status: 'active', checks: 856 },
    { id: 3, name: 'Sarah Smith', email: 'sarah@company.com', role: 'viewer', status: 'pending', checks: 0 },
    { id: 4, name: 'Rojhat K.', email: 'rojhat@company.com', role: 'editor', status: 'active', checks: 2100 },
  ];

  const usageData = [45, 60, 75, 50, 80, 95, 85]; // Mock bar chart heights

  return (
    <div className="animate-fade-in max-w-7xl mx-auto py-12 px-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-4">
        <div>
          <h2 className="text-3xl font-bold text-apple-text dark:text-white tracking-tight">
            {t('demoTitle')}
          </h2>
          <p className="text-apple-gray mt-2">
            {t('demoSubtitle')}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded-full text-xs font-bold uppercase tracking-wide">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            Live Demo
          </div>
          <button className="bg-apple-blue hover:bg-apple-blueHover text-white px-5 py-2 rounded-lg font-medium text-sm transition-colors shadow-sm">
             {t('inviteMember')}
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {/* Total Checks */}
        <div className="bg-white dark:bg-apple-darkCard p-6 rounded-2xl border border-zinc-100 dark:border-zinc-800 shadow-sm">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-10 h-10 rounded-full bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center text-apple-blue">
               <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
            </div>
            <span className="text-sm font-medium text-zinc-500 dark:text-zinc-400">{t('totalChecks')}</span>
          </div>
          <div className="text-3xl font-bold text-black dark:text-white mb-1">24,592</div>
          <div className="text-xs text-green-600 font-medium">+12% from last month</div>
        </div>

        {/* Active Users */}
        <div className="bg-white dark:bg-apple-darkCard p-6 rounded-2xl border border-zinc-100 dark:border-zinc-800 shadow-sm">
           <div className="flex items-center gap-4 mb-4">
            <div className="w-10 h-10 rounded-full bg-purple-50 dark:bg-purple-900/20 flex items-center justify-center text-purple-600">
               <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>
            </div>
            <span className="text-sm font-medium text-zinc-500 dark:text-zinc-400">{t('activeUsers')}</span>
          </div>
          <div className="text-3xl font-bold text-black dark:text-white mb-1">14</div>
          <div className="text-xs text-zinc-400 font-medium">18 Total Seats</div>
        </div>

        {/* API Usage */}
        <div className="bg-white dark:bg-apple-darkCard p-6 rounded-2xl border border-zinc-100 dark:border-zinc-800 shadow-sm">
           <div className="flex items-center gap-4 mb-4">
            <div className="w-10 h-10 rounded-full bg-orange-50 dark:bg-orange-900/20 flex items-center justify-center text-orange-600">
               <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"></path></svg>
            </div>
            <span className="text-sm font-medium text-zinc-500 dark:text-zinc-400">{t('apiCalls')}</span>
          </div>
          <div className="text-3xl font-bold text-black dark:text-white mb-1">89.2k</div>
          <div className="text-xs text-zinc-400 font-medium">Limit: 100k / month</div>
        </div>

        {/* Quality Score */}
         <div className="bg-white dark:bg-apple-darkCard p-6 rounded-2xl border border-zinc-100 dark:border-zinc-800 shadow-sm">
           <div className="flex items-center gap-4 mb-4">
            <div className="w-10 h-10 rounded-full bg-pink-50 dark:bg-pink-900/20 flex items-center justify-center text-pink-600">
               <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"></path></svg>
            </div>
            <span className="text-sm font-medium text-zinc-500 dark:text-zinc-400">{t('qualityScore')}</span>
          </div>
          <div className="text-3xl font-bold text-black dark:text-white mb-1">98.5%</div>
          <div className="text-xs text-green-600 font-medium">Excellent</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Usage Chart (Mock) */}
        <div className="lg:col-span-1 bg-white dark:bg-apple-darkCard p-8 rounded-3xl border border-zinc-100 dark:border-zinc-800 shadow-sm flex flex-col">
          <h3 className="text-lg font-semibold text-black dark:text-white mb-6">{t('usageTrends')}</h3>
          <div className="flex-grow flex items-end justify-between gap-2 h-48">
             {usageData.map((height, i) => (
               <div key={i} className="w-full bg-zinc-100 dark:bg-zinc-800 rounded-t-lg relative group">
                  <div 
                    className="absolute bottom-0 left-0 right-0 bg-apple-blue rounded-t-lg transition-all duration-500 hover:bg-apple-blueHover"
                    style={{ height: `${height}%` }}
                  ></div>
               </div>
             ))}
          </div>
          <div className="flex justify-between mt-4 text-xs text-zinc-400 font-medium uppercase tracking-wider">
             <span>Mon</span>
             <span>Sun</span>
          </div>
        </div>

        {/* Team Table */}
        <div className="lg:col-span-2 bg-white dark:bg-apple-darkCard rounded-3xl border border-zinc-100 dark:border-zinc-800 shadow-sm overflow-hidden">
            <div className="p-8 border-b border-zinc-100 dark:border-zinc-800">
                <h3 className="text-lg font-semibold text-black dark:text-white">{t('teamManagement')}</h3>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead className="bg-zinc-50 dark:bg-zinc-900/50 text-xs uppercase text-zinc-500 font-semibold tracking-wider">
                        <tr>
                            <th className="px-8 py-4">{t('name')}</th>
                            <th className="px-8 py-4">{t('role')}</th>
                            <th className="px-8 py-4">{t('status')}</th>
                            <th className="px-8 py-4 text-right">Usage</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
                        {teamMembers.map((member) => (
                            <tr key={member.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-900/30 transition-colors">
                                <td className="px-8 py-4">
                                    <div className="font-medium text-black dark:text-white">{member.name}</div>
                                    <div className="text-sm text-zinc-500">{member.email}</div>
                                </td>
                                <td className="px-8 py-4">
                                    <span className="text-sm capitalize text-zinc-700 dark:text-zinc-300 bg-zinc-100 dark:bg-zinc-800 px-3 py-1 rounded-full">
                                        {t(member.role as any) || member.role}
                                    </span>
                                </td>
                                <td className="px-8 py-4">
                                    <span className={`text-sm font-medium flex items-center gap-2 ${member.status === 'active' ? 'text-green-600' : 'text-amber-600'}`}>
                                        <span className={`w-1.5 h-1.5 rounded-full ${member.status === 'active' ? 'bg-green-600' : 'bg-amber-600'}`}></span>
                                        {t(member.status as any) || member.status}
                                    </span>
                                </td>
                                <td className="px-8 py-4 text-right font-mono text-sm text-zinc-600 dark:text-zinc-400">
                                    {member.checks.toLocaleString()}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
      </div>
    </div>
  );
};
