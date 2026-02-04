'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useFirestore, addDocumentNonBlocking, setDocumentNonBlocking } from '@/firebase';
import { collection, doc } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Star } from 'lucide-react';
import { RadioGroup, RadioGroupItem } from '../ui/radio-group';
import { Label } from '../ui/label';

const formSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters.'),
  role: z.string().min(2, 'Role is required.'),
  quote: z.string().min(10, 'Quote must be at least 10 characters.'),
  avatar: z.string().url('Please enter a valid image URL.'),
  rating: z.coerce.number().min(1).max(5),
});

type TestimonialFormValues = z.infer<typeof formSchema>;

interface TestimonialFormProps {
  testimonialId?: string;
  defaultValues?: Partial<TestimonialFormValues> | null;
  onSuccess?: () => void;
}

export default function TestimonialForm({ testimonialId, defaultValues, onSuccess }: TestimonialFormProps) {
  const firestore = useFirestore();
  const { toast } = useToast();
  const isEditing = !!testimonialId;

  const form = useForm<TestimonialFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: defaultValues || {
      name: '',
      role: '',
      quote: '',
      avatar: `https://i.pravatar.cc/150?u=${Math.random()}`,
      rating: 5,
    },
  });

  const onSubmit = async (values: TestimonialFormValues) => {
    try {
      if (isEditing) {
        const docRef = doc(firestore, 'testimonials', testimonialId);
        setDocumentNonBlocking(docRef, values, { merge: true });
        toast({
          title: 'Testimonial Updated',
          description: 'The testimonial has been successfully updated.',
        });
      } else {
        const testimonialsRef = collection(firestore, 'testimonials');
        addDocumentNonBlocking(testimonialsRef, {
          ...values,
          createdAt: new Date().toISOString(),
        });
        toast({
          title: 'Testimonial Added',
          description: 'The new testimonial has been successfully created.',
        });
      }
      form.reset({
        name: '',
        role: '',
        quote: '',
        avatar: `https://i.pravatar.cc/150?u=${Math.random()}`,
        rating: 5,
      });
      onSuccess?.(); // Callback to close dialog, etc.
    } catch (error) {
      console.error("Error saving testimonial: ", error);
      toast({
        variant: "destructive",
        title: "Something went wrong",
        description: "Could not save the testimonial. Please try again.",
      });
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <div className="grid sm:grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Name</FormLabel>
                <FormControl>
                  <Input placeholder="John Doe" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="role"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Role</FormLabel>
                <FormControl>
                  <Input placeholder="e.g., Parent, Alumni" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        <FormField
          control={form.control}
          name="avatar"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Avatar URL</FormLabel>
              <FormControl>
                <Input placeholder="https://..." {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="quote"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Quote</FormLabel>
              <FormControl>
                <Textarea placeholder="Enter the testimonial quote..." {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="rating"
          render={({ field }) => (
            <FormItem className="space-y-3">
              <FormLabel>Rating</FormLabel>
              <FormControl>
                <RadioGroup
                  onValueChange={(value) => field.onChange(Number(value))}
                  defaultValue={String(field.value)}
                  className="flex items-center space-x-2"
                >
                  {[1, 2, 3, 4, 5].map((value) => (
                    <FormItem key={value} className="flex items-center space-x-1 space-y-0">
                      <FormControl>
                        <RadioGroupItem value={String(value)} id={`rating-${value}-${testimonialId || 'new'}`} className="peer sr-only" />
                      </FormControl>
                      <Label htmlFor={`rating-${value}-${testimonialId || 'new'}`} className="cursor-pointer">
                        <Star className={`w-6 h-6 text-muted-foreground transition-colors hover:text-accent peer-data-[state=checked]:text-accent peer-data-[state=checked]:fill-accent`} />
                      </Label>
                    </FormItem>
                  ))}
                </RadioGroup>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" disabled={form.formState.isSubmitting}>
          {form.formState.isSubmitting ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              {isEditing ? 'Updating...' : 'Adding...'}
            </>
          ) : (
            isEditing ? 'Update Testimonial' : 'Add Testimonial'
          )}
        </Button>
      </form>
    </Form>
  );
}

    