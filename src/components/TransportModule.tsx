import React from 'react';
import { MapPin, Users } from 'lucide-react';
import { Student } from '../types';

interface TransportModuleProps {
  students?: Student[];
}

const ROUTE_NAMES = [
  'YSR nagar',
  'Kumari gunta colony',
  'Sramika Nagar',
  'Kothur',
  'Ramakotaiah nagar',
  'Anjani modern city',
  'Teachers colony',
  'Police colony',
  'Revenue colony',
  'Gandhi Nagar road',
  'Dycus road',
  'Chanakya Puri street'
];

export const TransportModule: React.FC<TransportModuleProps> = ({ students = [] }) => {
  // 1. Compute standard routes counts
  const standardRoutes = ROUTE_NAMES.map(name => {
    const matchedCount = students.filter(student => {
      // Must be school bus mode
      if (student.transportMode !== 'School Bus') return false;
      const dbRoute = student.busRoute?.trim().toLowerCase() || '';
      return dbRoute === name.toLowerCase();
    }).length;

    return {
      routeName: name,
      studentsCount: matchedCount,
      isCustom: false
    };
  });

  // 2. Compute dynamic custom route locations defined by users under 'Others'
  const customRouteNames: string[] = [];
  students.forEach(student => {
    if (student.transportMode === 'School Bus' && student.busRoute) {
      const trimmedRoute = student.busRoute.trim();
      if (trimmedRoute) {
        const isStandard = ROUTE_NAMES.some(
          sr => sr.toLowerCase() === trimmedRoute.toLowerCase()
        );
        if (!isStandard) {
          const alreadyAdded = customRouteNames.some(
            c => c.toLowerCase() === trimmedRoute.toLowerCase()
          );
          if (!alreadyAdded) {
            customRouteNames.push(trimmedRoute);
          }
        }
      }
    }
  });

  const customRoutes = customRouteNames.map(name => {
    const matchedCount = students.filter(student => {
      if (student.transportMode !== 'School Bus') return false;
      return (student.busRoute?.trim().toLowerCase() || '') === name.toLowerCase();
    }).length;

    return {
      routeName: name,
      studentsCount: matchedCount,
      isCustom: true
    };
  });

  const allRoutesToShow = [...standardRoutes, ...customRoutes];

  return (
    <div className="space-y-6">
      {/* Module Title */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 tracking-tight">Active Transport Routes</h2>
          <p className="text-sm text-slate-500 mt-1">Overview of school-operated areas and commuting students counts.</p>
        </div>
        {customRoutes.length > 0 && (
          <div className="text-xs font-semibold px-3 py-1.5 bg-slate-100 text-slate-600 rounded-lg flex items-center gap-1.5 border border-slate-200 self-start sm:self-center">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>{customRoutes.length} Custom Locations Registered</span>
          </div>
        )}
      </div>

      {/* Simplified, elegantly designed routes grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {allRoutesToShow.map((route, idx) => (
          <div 
            key={idx} 
            className={`bg-white p-5 rounded-2xl border transition-all flex items-center justify-between ${
              route.isCustom 
                ? 'border-emerald-200/80 bg-emerald-50/5/30 hover:border-emerald-300 shadow-xs' 
                : 'border-slate-200 hover:border-slate-300 shadow-xs hover:shadow-sm'
            }`}
          >
            <div className="flex items-center gap-3 overflow-hidden">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 border ${
                route.isCustom
                  ? 'bg-emerald-50 text-emerald-600 border-emerald-100/50'
                  : 'bg-blue-50 text-blue-600 border-blue-100/50'
              }`}>
                <MapPin size={20} className="stroke-[2]" />
              </div>
              <div className="overflow-hidden">
                <h3 className="font-semibold text-slate-800 text-sm tracking-tight truncate" title={route.routeName}>
                  {route.routeName}
                </h3>
                <p className="text-slate-400 text-xs mt-0.5">
                  {route.isCustom ? 'Custom Added Route' : 'Designated Area Route'}
                </p>
              </div>
            </div>
            
            <div className="flex flex-col items-end flex-shrink-0 pl-3">
              <span className={`text-lg font-black leading-none ${route.isCustom ? 'text-emerald-700' : 'text-slate-800'}`}>
                {route.studentsCount}
              </span>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mt-1 flex items-center gap-1">
                <Users size={10} />
                <span>Students</span>
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
