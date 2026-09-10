import React from 'react';
import { Droplets, Shield, Trash2, CheckCircle, AlertTriangle, ShieldCheck, Info } from 'lucide-react';

export function Prevention() {
  return (
    <div className="p-4 md:p-8 max-w-3xl mx-auto space-y-6 pb-24">
      <header className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900 mb-2">How to Prevent It</h1>
        <p className="text-slate-500">Essential guidelines to stop mosquito breeding and protect your community.</p>
      </header>

      <div className="space-y-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-start gap-4">
          <div className="bg-blue-100 p-3 rounded-xl text-blue-600 shrink-0">
            <Droplets className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold text-base text-slate-800">Remove Stagnant Water</h3>
            <p className="text-sm text-slate-500 mt-1 leading-relaxed">Mosquitoes breed in still water. Empty, scrub, turn over, cover, or throw out items that hold water, such as tires, buckets, planters, toys, pools, birdbaths, flowerpots, or trash containers.</p>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-start gap-4">
          <div className="bg-green-100 p-3 rounded-xl text-green-600 shrink-0">
            <Shield className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold text-base text-slate-800">Cover Water Storage</h3>
            <p className="text-sm text-slate-500 mt-1 leading-relaxed">Tightly cover water storage containers (buckets, cisterns, rain barrels) so that mosquitoes cannot get inside to lay eggs. For containers without lids, use wire mesh with holes smaller than an adult mosquito.</p>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-start gap-4">
          <div className="bg-amber-100 p-3 rounded-xl text-amber-600 shrink-0">
            <Trash2 className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold text-base text-slate-800">Maintain Drains and Gutters</h3>
            <p className="text-sm text-slate-500 mt-1 leading-relaxed">Clean out eaves, troughs and gutters. Remove leaves and debris that can block water flow. Stagnant water in blocked gutters is a primary breeding site during monsoon.</p>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-start gap-4">
          <div className="bg-purple-100 p-3 rounded-xl text-purple-600 shrink-0">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold text-base text-slate-800">Use Personal Protection</h3>
            <p className="text-sm text-slate-500 mt-1 leading-relaxed">Wear long-sleeved shirts and long pants. Use insect repellent consistently. Sleep under a mosquito bed net if air conditioned or screened rooms are not available or if sleeping outdoors.</p>
          </div>
        </div>

        <div className="bg-rose-50 p-5 rounded-2xl border border-rose-100 shadow-sm flex items-start gap-4 mt-8">
          <div className="bg-rose-100 p-3 rounded-xl text-rose-600 shrink-0">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold text-base text-rose-900">Report Breeding Sites</h3>
            <p className="text-sm text-rose-700 mt-1 leading-relaxed">Community action is key. If you spot a stagnant water body or potential breeding site, use the "Report" feature in this app to alert local authorities and your neighbors.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
