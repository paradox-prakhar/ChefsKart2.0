import { useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ShieldCheck, CreditCard, ArrowLeft, Loader2, CheckCircle2, AlertTriangle } from 'lucide-react';
import { api } from '../api';

const loadRazorpay = () =>
  new Promise((resolve) => {
    if (window.Razorpay) return resolve(true);

    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });

const Payment = () => {
  const [processing, setProcessing] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const [chefState, setChefState] = useState({ id: null, data: null });
  const navigate = useNavigate();
  const location = useLocation();

  const chefId = location.state?.chefId || null;
  const amountRupees = useMemo(() => {
    const a = Number(location.state?.amount);
    return Number.isFinite(a) && a > 0 ? Math.round(a) : 2800;
  }, [location.state?.amount]);

  const chef = chefState.id === chefId ? chefState.data : null;

  useEffect(() => {
    let cancelled = false;

    if (!chefId) return;

    api
      .get(`/api/chefs/${chefId}`)
      .then((res) => {
        if (cancelled) return;
        setChefState({ id: chefId, data: res.data });
      })
      .catch(() => {
        if (cancelled) return;
        setChefState({ id: chefId, data: null });
      });

    return () => {
      cancelled = true;
    };
  }, [chefId]);

  const handleRazorpayPayment = async () => {
    setError('');
    setProcessing(true);

    try {
      const ok = await loadRazorpay();
      if (!ok) throw new Error('Failed to load Razorpay checkout. Please check your internet connection.');

      const keyRes = await api.get('/api/payments/razorpay/key');
      const keyId = keyRes.data?.keyId;
      if (!keyId) throw new Error('Unable to load Razorpay key');

      const orderRes = await api.post('/api/payments/razorpay/order', {
        amount: amountRupees * 100,
        currency: 'INR',
        receipt: `booking_${Date.now()}`,
        notes: {
          chefId: chefId || undefined,
        },
      });

      const order = orderRes.data;
      if (!order?.id) throw new Error('Failed to create Razorpay order');

      const options = {
        key: keyId,
        amount: order.amount,
        currency: order.currency,
        name: 'ChefKart',
        description: 'Chef booking payment',
        order_id: order.id,
        handler: async (response) => {
          try {
            const verifyRes = await api.post('/api/payments/razorpay/verify', {
              orderId: response.razorpay_order_id,
              paymentId: response.razorpay_payment_id,
              signature: response.razorpay_signature,
            });

            if (!verifyRes.data?.valid) {
              setError('Payment verification failed. If money was deducted, please contact support.');
              setProcessing(false);
              return;
            }

            // Create booking in database
            await api.post('/api/bookings', {
              chefId: chefId,
              date: location.state?.date || new Date().toISOString().split('T')[0],
              time: location.state?.time || '19:00',
              guests: location.state?.guests || 4,
              address: 'Registered User Address',
              specialRequests: '',
              totalPrice: amountRupees,
            });

            setProcessing(false);
            setSuccess(true);
            setTimeout(() => navigate('/dashboard'), 2500);
          } catch (err) {
            setProcessing(false);
            setError(err?.response?.data?.message || err.message || 'Payment verification failed');
          }
        },
        theme: {
          color: '#bc5090',
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.on('payment.failed', (resp) => {
        setProcessing(false);
        const msg = resp?.error?.description || resp?.error?.reason || 'Payment failed';
        setError(msg);
      });
      rzp.open();
    } catch (err) {
      setProcessing(false);
      setError(err?.response?.data?.message || err.message || 'Payment failed');
    }
  };

  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20 px-6">
        <div className="max-w-md w-full text-center space-y-8 animate-in zoom-in-95 duration-1000">
          <div className="w-24 h-24 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center mx-auto shadow-[0_0_60px_rgba(16,185,129,0.3)]">
            <CheckCircle2 className="w-12 h-12 text-emerald-500" />
          </div>
          <h1 className="text-4xl font-black text-white tracking-tighter">Transaction <span className="text-gradient-warm">Authorized</span></h1>
          <p className="text-slate-400 font-light leading-relaxed">Your engagement has been secured. Redirecting to your dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-20 px-6 min-h-screen">
      <div className="max-w-4xl mx-auto flex flex-col lg:flex-row gap-12">
        {/* Left: Summary */}
        <div className="lg:w-1/3 space-y-8 order-2 lg:order-1">
          <div className="glass-card p-8 border-white/5">
            <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-[#bc5090] mb-6">Engagement Summary</h3>
            <div className="space-y-4 mb-8">
              <div className="flex justify-between text-sm">
                <span className="text-slate-500 font-light">Chef</span>
                <span className="text-white font-bold">{chef?.name || 'Selected Chef'}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-500 font-light">Experience</span>
                <span className="text-white font-bold">Signature Tasting</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-500 font-light">Guests</span>
                <span className="text-white font-bold">4 Guests</span>
              </div>
            </div>
            <div className="pt-6 border-t border-white/5 flex justify-between items-end">
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">Total Investment</span>
              <span className="text-3xl font-black text-white">₹{amountRupees}</span>
            </div>
          </div>
          
          <div className="flex items-center gap-4 px-6 py-4 bg-white/5 rounded-2xl border border-white/5 opacity-50 grayscale hover:grayscale-0 transition-all">
            <ShieldCheck className="w-5 h-5 text-emerald-400" />
            <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Bank-Grade Encryption Active</span>
          </div>
        </div>

        {/* Right: Razorpay */}
        <div className="lg:w-2/3 space-y-8 order-1 lg:order-2">
          <div className="glass-card p-10 border-white/5 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-6 opacity-10">
              <CreditCard className="w-20 h-20 text-[#bc5090]" />
            </div>

            <div className="mb-10">
              <button 
                onClick={() => navigate('/booking')}
                className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-500 hover:text-white transition-colors mb-6"
              >
                <ArrowLeft className="w-4 h-4" /> Back to Booking
              </button>
              <h2 className="text-3xl font-black text-white tracking-tighter">Secure <span className="text-gradient-light">Payment</span></h2>
              <p className="text-slate-400 font-light text-sm mt-1">Pay via Razorpay checkout to confirm your booking.</p>
            </div>

            {error ? (
              <div className="mb-6 p-4 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-200 text-sm flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 mt-0.5" />
                <div>
                  <div className="font-bold">Payment Error</div>
                  <div className="text-rose-200/80">{error}</div>
                </div>
              </div>
            ) : null}

            <button
              type="button"
              disabled={processing}
              onClick={handleRazorpayPayment}
              className="w-full btn-primary py-6 text-xl flex items-center justify-center gap-3 relative overflow-hidden"
            >
              {processing ? (
                <Loader2 className="w-6 h-6 animate-spin" />
              ) : (
                <>
                  <ShieldCheck className="w-6 h-6" />
                  <span>Pay with Razorpay</span>
                </>
              )}
            </button>

            <div className="mt-8 text-center">
              <p className="text-[9px] text-slate-500 font-light leading-relaxed">
                By proceeding, you agree to our Terms of Engagement and the non-refundable procurement deposit included in the total.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Payment;

