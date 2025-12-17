import React, { useState } from 'react';
import { ActivityRecord } from '../types';
import { Calendar, Clock, Activity, Dumbbell, GraduationCap, Plus, X, PenLine } from 'lucide-react';

interface ActivityListProps {
  activities: ActivityRecord[];
  onAdd: (activity: ActivityRecord) => void;
}

const ActivityList: React.FC<ActivityListProps> = ({ activities, onAdd }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    date: new Date().toISOString().split('T')[0],
    duration: '',
    category: 'PRACTICE' as 'PRACTICE' | 'TRAINING' | 'LESSON',
    content: ''
  });

  const getIcon = (category: string) => {
    switch (category) {
      case 'TRAINING': return <Dumbbell size={18} className="text-orange-500" />;
      case 'LESSON': return <GraduationCap size={18} className="text-blue-500" />;
      default: return <Activity size={18} className="text-emerald-500" />;
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.date) return;

    const newActivity: ActivityRecord = {
      id: Date.now().toString(),
      ...formData
    };

    onAdd(newActivity);
    setIsModalOpen(false);
    setFormData({
      title: '',
      date: new Date().toISOString().split('T')[0],
      duration: '',
      category: 'PRACTICE',
      content: ''
    });
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 h-full flex flex-col overflow-hidden relative">
      <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-white sticky top-0 z-10">
        <h2 className="text-lg font-bold text-slate-800 flex items-center">
          <span className="w-2 h-6 bg-emerald-500 rounded-full mr-2"></span>
          活動報告
        </h2>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-emerald-50 hover:bg-emerald-100 text-emerald-600 p-2 rounded-full transition-colors"
        >
          <PenLine size={20} />
        </button>
      </div>

      <div className="overflow-y-auto flex-1 p-0">
        {activities.map((activity) => (
          <div key={activity.id} className="p-4 border-b border-slate-50 hover:bg-slate-50 transition-colors group">
            <div className="flex justify-between items-start mb-2">
               <div className="flex items-center gap-2">
                 <div className="p-2 bg-slate-100 rounded-lg">
                    {getIcon(activity.category)}
                 </div>
                 <div>
                    <h3 className="font-bold text-slate-800 text-sm">{activity.title}</h3>
                    <div className="flex items-center gap-2 text-xs text-slate-500 mt-0.5">
                       <span className="flex items-center gap-1"><Calendar size={12} /> {activity.date}</span>
                       <span className="flex items-center gap-1"><Clock size={12} /> {activity.duration}</span>
                    </div>
                 </div>
               </div>
               <span className="text-xs px-2 py-1 bg-slate-100 text-slate-600 rounded-full font-medium">
                 {activity.category}
               </span>
            </div>
            <p className="text-sm text-slate-600 pl-[3.25rem] leading-relaxed whitespace-pre-wrap">
               {activity.content}
            </p>
          </div>
        ))}
        {activities.length === 0 && (
          <div className="p-8 text-center text-slate-400 text-sm">
            まだ記録がありません。<br/>右上のボタンから追加してください。
          </div>
        )}
      </div>

      {/* Add Activity Modal */}
      {isModalOpen && (
        <div className="absolute inset-0 z-50 bg-white/90 backdrop-blur-sm flex flex-col p-4 animate-fade-in">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-slate-800 text-lg">新しい記録</h3>
            <button 
              onClick={() => setIsModalOpen(false)}
              className="p-2 hover:bg-slate-100 rounded-full text-slate-500"
            >
              <X size={24} />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="flex-1 flex flex-col gap-4 overflow-y-auto pb-4">
            <div>
              <label className="block text-xs font-bold text-slate-500 mb-1">タイトル</label>
              <input 
                type="text" 
                required
                value={formData.title}
                onChange={e => setFormData({...formData, title: e.target.value})}
                placeholder="例: サーブ練習"
                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
            
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-500 mb-1">日付</label>
                <input 
                  type="date" 
                  required
                  value={formData.date}
                  onChange={e => setFormData({...formData, date: e.target.value})}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 mb-1">時間</label>
                <input 
                  type="text" 
                  value={formData.duration}
                  onChange={e => setFormData({...formData, duration: e.target.value})}
                  placeholder="例: 2h"
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-500 mb-2">カテゴリー</label>
              <div className="flex gap-2">
                {(['PRACTICE', 'TRAINING', 'LESSON'] as const).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setFormData({...formData, category: cat})}
                    className={`flex-1 py-2 text-xs font-bold rounded-lg border transition-all ${
                      formData.category === cat 
                        ? 'bg-emerald-600 text-white border-emerald-600 shadow-md transform scale-105' 
                        : 'bg-white text-slate-500 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex-1">
              <label className="block text-xs font-bold text-slate-500 mb-1">内容</label>
              <textarea 
                value={formData.content}
                onChange={e => setFormData({...formData, content: e.target.value})}
                placeholder="練習内容や気づきを詳しく..."
                className="w-full h-full min-h-[120px] px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 resize-none"
              />
            </div>

            <button 
              type="submit"
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 rounded-xl shadow-lg shadow-emerald-200 transition-all active:scale-[0.98] flex items-center justify-center gap-2"
            >
              <Plus size={18} />
              記録に追加
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default ActivityList;