import React from 'react';
import Head from 'next/head';

export default function Checkout() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-12 px-6 sm:px-10">
      <Head>
        <title>إتمام الشراء | 3D Store</title>
      </Head>

      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-10 text-center sm:text-right">إتمام عملية الشراء</h1>
        
        <div className="grid gap-10 lg:grid-cols-3">
          {/* نموذج البيانات */}
          <div className="lg:col-span-2 space-y-8">
            <section className="glass-panel rounded-[32px] border border-white/10 bg-slate-900/50 p-8 shadow-glass backdrop-blur-xl">
              <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-cyan-400"></span>
                معلومات الشحن
              </h2>
              <div className="grid gap-6 sm:grid-cols-2">
                <div className="space-y-2">
                  <label className="text-sm text-slate-400 mr-2">الاسم بالكامل</label>
                  <input type="text" className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 outline-none focus:border-cyan-500 transition" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm text-slate-400 mr-2">رقم الهاتف</label>
                  <input type="tel" className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 outline-none focus:border-cyan-500 transition" />
                </div>
                <div className="sm:col-span-2 space-y-2">
                  <label className="text-sm text-slate-400 mr-2">العنوان بالتفصيل</label>
                  <input type="text" className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 outline-none focus:border-cyan-500 transition" />
                </div>
              </div>
            </section>

            <section className="glass-panel rounded-[32px] border border-white/10 bg-slate-900/50 p-8 shadow-glass backdrop-blur-xl">
              <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-cyan-400"></span>
                طريقة الدفع
              </h2>
              <div className="grid gap-4 sm:grid-cols-3">
                {['Stripe', 'PayPal', 'Wallet'].map((method) => (
                  <label key={method} className="relative flex cursor-pointer items-center justify-center rounded-2xl border border-white/10 bg-white/5 p-4 hover:bg-white/10 transition">
                    <input type="radio" name="payment" className="peer sr-only" />
                    <span className="peer-checked:text-cyan-400 font-medium">{method}</span>
                    <div className="absolute inset-0 rounded-2xl border-2 border-transparent peer-checked:border-cyan-500/50 transition"></div>
                  </label>
                ))}
              </div>
            </section>
          </div>

          {/* ملخص الطلب */}
          <aside className="lg:col-span-1">
            <div className="sticky top-10 glass-panel rounded-[32px] border border-white/10 bg-slate-900/50 p-8 shadow-glass backdrop-blur-xl">
              <h2 className="text-xl font-semibold mb-6">ملخص الطلب</h2>
              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-slate-400">
                  <span>المجموع الفرعي</span>
                  <span>2,999 AED</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>الشحن</span>
                  <span className="text-green-400">مجاني</span>
                </div>
                <div className="border-t border-white/10 pt-4 flex justify-between text-xl font-bold">
                  <span>الإجمالي</span>
                  <span className="text-cyan-400">2,999 AED</span>
                </div>
              </div>
              <button className="w-full rounded-full bg-cyan-500 py-4 font-bold text-slate-950 hover:bg-cyan-400 transition shadow-lg shadow-cyan-500/20">
                تأكيد الطلب الآن
              </button>
              <p className="text-xs text-center text-slate-500 mt-4">
                بإتمامك للطلب، أنت توافق على شروط الاستخدام والخصوصية.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}