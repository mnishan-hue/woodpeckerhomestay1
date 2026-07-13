import { useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Phone, Mail, Instagram, User, Calendar, Users, MessageSquare } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { insertInquirySchema, type InsertInquiry } from '@/lib/schemas';
import { useCreateInquiry } from '@/hooks/use-inquiries';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function BookingModal({ isOpen, onClose }: BookingModalProps) {
  const { toast } = useToast();
  const createInquiry = useCreateInquiry();

  const form = useForm<InsertInquiry>({
    resolver: zodResolver(insertInquirySchema),
    defaultValues: {
      name: '',
      phone: '',
      checkIn: '',
      checkOut: '',
      guests: 2,
      message: '',
    },
  });

  useEffect(() => {
    if (!isOpen) {
      form.reset();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  function onSubmit(values: InsertInquiry) {
    createInquiry.mutate(
      { data: values },
      {
        onSuccess: () => {
          toast({
            title: 'Booking Request Sent',
            description: 'We will contact you shortly to confirm your stay.',
          });
          form.reset();
          onClose();

          const nights =
            values.checkIn && values.checkOut
              ? Math.max(
                  1,
                  Math.round(
                    (new Date(values.checkOut).getTime() -
                      new Date(values.checkIn).getTime()) /
                      86400000,
                  ),
                )
              : null;

          const formatDate = (d: string) => {
            if (!d) return '—';
            return new Date(d).toLocaleDateString('en-IN', {
              weekday: 'short',
              day: 'numeric',
              month: 'long',
              year: 'numeric',
            });
          };

          const lines = [
            '🌿 *New Booking Request — The Woodpecker Homestay* 🌿',
            '━━━━━━━━━━━━━━━━━━━━━━',
            '',
            `👤 *Guest Name:* ${values.name}`,
            `📱 *Phone:* ${values.phone}`,
            '',
            `📅 *Check-in:*  ${formatDate(values.checkIn)}`,
            `📅 *Check-out:* ${formatDate(values.checkOut)}`,
            nights ? `🌙 *Duration:* ${nights} night${nights > 1 ? 's' : ''}` : '',
            `👥 *Guests:* ${values.guests} person${values.guests > 1 ? 's' : ''}`,
            '',
            `💬 *Special Requests:*`,
            values.message ? values.message : 'None',
            '',
            '━━━━━━━━━━━━━━━━━━━━━━',
            '📍 Manchalli Village, South Kodagu (Kutta – 571250)',
          ].filter((l) => l !== null);

          const text = lines.join('\n');
          window.open(`https://wa.me/918618212993?text=${encodeURIComponent(text)}`, '_blank');
        },
      },
    );
  }

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-xl bg-[#0a1a14]/95 backdrop-blur-2xl border-white/10 text-white shadow-2xl p-0 overflow-hidden sm:rounded-[2rem] [&>button]:z-20 [&>button]:text-white/70 [&>button]:hover:text-white [&>button]:top-4 [&>button]:right-4">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/5 pointer-events-none" />

        <div className="relative z-10 p-6 md:p-10 max-h-[90vh] overflow-y-auto no-scrollbar">
          <DialogHeader className="mb-8 text-center">
            <DialogTitle className="font-display text-3xl md:text-4xl text-white font-medium mb-2">
              Reserve Your Escape
            </DialogTitle>
            <DialogDescription className="text-white/60 text-base">
              Fill in your details and we'll handle the rest.
            </DialogDescription>
          </DialogHeader>

          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem className="space-y-1.5">
                    <FormLabel className="text-white/70 text-xs uppercase tracking-widest font-medium flex items-center gap-2">
                      <User className="w-3.5 h-3.5 text-accent" /> Full Name
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Enter your name"
                        className="bg-white/5 border-white/10 focus:border-accent/50 rounded-xl h-12 text-white px-4"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="phone"
                render={({ field }) => (
                  <FormItem className="space-y-1.5">
                    <FormLabel className="text-white/70 text-xs uppercase tracking-widest font-medium flex items-center gap-2">
                      <Phone className="w-3.5 h-3.5 text-accent" /> Phone Number
                    </FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Enter your mobile number"
                        className="bg-white/5 border-white/10 focus:border-accent/50 rounded-xl h-12 text-white px-4"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="grid grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="checkIn"
                  render={({ field }) => (
                    <FormItem className="space-y-1.5">
                      <FormLabel className="text-white/70 text-xs uppercase tracking-widest font-medium flex items-center gap-2">
                        <Calendar className="w-3.5 h-3.5 text-accent" /> Check-in
                      </FormLabel>
                      <FormControl>
                        <Input
                          type="date"
                          className="bg-white/5 border-white/10 focus:border-accent/50 rounded-xl h-12 text-white px-4 appearance-none"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="checkOut"
                  render={({ field }) => (
                    <FormItem className="space-y-1.5">
                      <FormLabel className="text-white/70 text-xs uppercase tracking-widest font-medium flex items-center gap-2">
                        <Calendar className="w-3.5 h-3.5 text-accent" /> Check-out
                      </FormLabel>
                      <FormControl>
                        <Input
                          type="date"
                          className="bg-white/5 border-white/10 focus:border-accent/50 rounded-xl h-12 text-white px-4 appearance-none"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="guests"
                render={({ field }) => (
                  <FormItem className="space-y-1.5">
                    <FormLabel className="text-white/70 text-xs uppercase tracking-widest font-medium flex items-center gap-2">
                      <Users className="w-3.5 h-3.5 text-accent" /> Total Guests
                    </FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        className="bg-white/5 border-white/10 focus:border-accent/50 rounded-xl h-12 text-white px-4"
                        {...field}
                        onChange={(e) => field.onChange(parseInt(e.target.value))}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="message"
                render={({ field }) => (
                  <FormItem className="space-y-1.5">
                    <FormLabel className="text-white/70 text-xs uppercase tracking-widest font-medium flex items-center gap-2">
                      <MessageSquare className="w-3.5 h-3.5 text-accent" /> Special Requests
                    </FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Any dietary preferences or questions?"
                        className="bg-white/5 border-white/10 focus:border-accent/50 rounded-xl min-h-[100px] text-white p-4 resize-none text-sm"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button
                type="submit"
                className="w-full bg-accent hover:bg-accent/90 text-white h-14 rounded-xl text-lg font-medium shadow-xl shadow-accent/10 transition-all mt-4"
                disabled={createInquiry.isPending}
              >
                {createInquiry.isPending ? 'Sending...' : 'Submit Booking Request'}
              </Button>
            </form>
          </Form>

          <div className="mt-8 pt-8 border-t border-white/5 flex flex-col items-center gap-4">
            <p className="text-white/40 text-xs uppercase tracking-widest font-medium">
              Or Contact Directly
            </p>
            <div className="flex gap-4">
              <a
                href="tel:+919902230943"
                className="p-3 rounded-full bg-white/5 border border-white/10 text-accent hover:bg-accent hover:text-white transition-all"
              >
                <Phone className="w-5 h-5" />
              </a>
              <a
                href="mailto:thewoodpeckerstay@gmail.com"
                className="p-3 rounded-full bg-white/5 border border-white/10 text-accent hover:bg-accent hover:text-white transition-all"
              >
                <Mail className="w-5 h-5" />
              </a>
              <a
                href="https://www.instagram.com/the_woodpecker_stay_"
                target="_blank"
                rel="noreferrer"
                className="p-3 rounded-full bg-white/5 border border-white/10 text-accent hover:bg-accent hover:text-white transition-all"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
