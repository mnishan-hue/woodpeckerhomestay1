import { useCreateInquiry as useCreateInquiryMutation } from '@workspace/api-client-react';
import { useToast } from '@/hooks/use-toast';

export function useCreateInquiry() {
  const { toast } = useToast();

  return useCreateInquiryMutation({
    mutation: {
      onSuccess: () => {
        toast({
          title: 'Inquiry Sent Successfully',
          description: 'We will get back to you shortly to confirm your stay.',
          variant: 'default',
        });
      },
      onError: (error: unknown) => {
        const data = (error as { data?: { error?: string } } | undefined)?.data;
        toast({
          title: 'Submission Failed',
          description: data?.error ?? 'Failed to submit inquiry.',
          variant: 'destructive',
        });
      },
    },
  });
}
