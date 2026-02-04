'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { useRouter } from 'next/navigation';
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
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useFirestore, useUser } from '@/firebase';
import { collection, doc, addDoc, setDoc } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import { useState, useTransition } from 'react';
import { getStorage, ref, uploadBytesResumable, getDownloadURL } from "firebase/storage";
import { Progress } from "@/components/ui/progress";
import { UploadCloud, File as FileIcon, X, Loader2, ImagePlus, CalendarIcon } from "lucide-react";
import Image from 'next/image';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';

const FileUpload = ({ onUpload, initialUrl, onInsert }: { onUpload: (url: string) => void, initialUrl?: string | null, onInsert?: (url: string) => void }) => {
    const { user, isUserLoading } = useUser();
    const { toast } = useToast();
    const [uploadProgress, setUploadProgress] = useState(0);
    const [fileUrl, setFileUrl] = useState(initialUrl || null);
    const [error, setError] = useState<string | null>(null);
    const [isUploading, setIsUploading] = useState(false);

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        if (isUserLoading) {
            toast({ variant: "destructive", title: "Please wait", description: "User authentication is still in progress." });
            return;
        }
        if (!user) {
            toast({ variant: "destructive", title: "Authentication Error", description: "You must be logged in to upload files." });
            return;
        }

        const file = event.target.files?.[0];
        if (!file) return;

        const MAX_FILE_SIZE = 2 * 1024 * 1024; // 2 MB
        if (file.size > MAX_FILE_SIZE) {
            const errorMessage = "File size must be less than 2MB.";
            setError(errorMessage);
            toast({ variant: "destructive", title: "File Too Large", description: errorMessage });
            // Clear the file input
            if(event.target) {
                event.target.value = "";
            }
            return;
        }


        setError(null);
        setUploadProgress(0);
        setIsUploading(true);

        const storage = getStorage();
        const storageRef = ref(storage, `images/${Date.now()}_${file.name}`);
        const uploadTask = uploadBytesResumable(storageRef, file);

        uploadTask.on('state_changed',
            (snapshot) => {
                const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
                setUploadProgress(progress);
            },
            (error) => {
                console.error("Upload failed:", error);
                let errorMessage = "Upload failed. Please try again.";
                if (error.code === 'storage/unauthorized') {
                    errorMessage = "Permission denied. You do not have access to upload files.";
                }
                setError(errorMessage);
                toast({ variant: "destructive", title: "Upload Error", description: errorMessage });
                setUploadProgress(0);
                setIsUploading(false);
            },
            () => {
                getDownloadURL(uploadTask.snapshot.ref).then((downloadURL) => {
                    setFileUrl(downloadURL);
                    onUpload(downloadURL);
                    setUploadProgress(100);
                    setIsUploading(false);
                });
            }
        );
    };
    
    const handleRemoveImage = () => {
        setFileUrl(null);
        onUpload("");
        setUploadProgress(0);
        setIsUploading(false);
    };

    const handleInsertImage = () => {
        if (fileUrl && onInsert) {
            onInsert(fileUrl);
        }
    };

    const isDisabled = isUploading || isUserLoading;

    return (
        <div className="space-y-2">
            {fileUrl ? (
                <div className="relative w-full h-40 rounded-md overflow-hidden group">
                    <Image src={fileUrl} alt="Uploaded image" layout="fill" objectFit="cover" />
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                         <Button
                            type="button"
                            variant="destructive"
                            size="sm"
                            className="mr-2"
                            onClick={handleRemoveImage}
                            disabled={isDisabled}
                        >
                            <X className="h-4 w-4 mr-1" /> Remove
                        </Button>
                        {onInsert && (
                            <Button
                                type="button"
                                variant="secondary"
                                size="sm"
                                onClick={handleInsertImage}
                            >
                                <ImagePlus className="h-4 w-4 mr-1" /> Insert
                            </Button>
                        )}
                    </div>
                </div>
            ) : (
                <label className={`flex flex-col items-center justify-center w-full h-40 border-2 border-dashed rounded-lg bg-card transition-colors ${isDisabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer hover:bg-muted'}`}>
                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                        {isUploading ? (
                            <Loader2 className="w-8 h-8 mb-2 text-muted-foreground animate-spin" />
                        ) : (
                            <UploadCloud className="w-8 h-8 mb-2 text-muted-foreground" />
                        )}
                        <p className="mb-1 text-sm text-muted-foreground">
                            {isUploading ? 'Uploading...' : <><span className="font-semibold">Click to upload</span></>}
                        </p>
                        <p className="text-xs text-muted-foreground">PNG, JPG or GIF (max 2MB)</p>
                    </div>
                    <input type="file" className="hidden" onChange={handleFileChange} accept="image/png, image/jpeg, image/gif" disabled={isDisabled} />
                </label>
            )}
             {isUploading && uploadProgress < 100 && (
                <Progress value={uploadProgress} className="w-full h-2" />
            )}
            {error && <p className="text-sm text-destructive">{error}</p>}
        </div>
    );
};


const formSchema = z.object({
  title: z.string().min(5, 'Title must be at least 5 characters.'),
  author: z.string().min(2, 'Author name must be at least 2 characters.'),
  excerpt: z.string().min(10, 'Excerpt must be at least 10 characters.'),
  content: z.string().min(20, 'Content must be at least 20 characters.'),
  imageUrl: z.string().url('Please upload an image.'),
  category: z.string().min(3, 'Category is required.'),
  publishedAt: z.date({
    required_error: "A publication date is required.",
  }),
  contentImageUrls: z.array(z.string().url().or(z.literal(''))).optional(),
});

type NewsArticleFormValues = z.infer<typeof formSchema>;

interface NewsArticleFormProps {
  articleId?: string;
  defaultValues?: Partial<NewsArticleFormValues>;
}

export default function NewsArticleForm({ articleId, defaultValues }: NewsArticleFormProps) {
  const firestore = useFirestore();
  const router = useRouter();
  const { toast } = useToast();
  const { user } = useUser();
  const isEditing = !!articleId;
  const [isPending, startTransition] = useTransition();

  const form = useForm<NewsArticleFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      ...defaultValues,
      author: defaultValues?.author || user?.displayName || 'aLphabet School',
      publishedAt: defaultValues?.publishedAt ? new Date(defaultValues.publishedAt) : new Date(),
      contentImageUrls: defaultValues?.contentImageUrls || [],
    },
  });

  const handleInsertImage = (url: string) => {
    const currentContent = form.getValues('content');
    const imageHtml = `<img src="${url}" alt="Blog content image" style="width:100%; height:auto; border-radius: 0.5rem; margin-top: 1rem; margin-bottom: 1rem;" />`;
    form.setValue('content', `${currentContent}\n${imageHtml}`);
    toast({
        title: "Image Inserted",
        description: "The image HTML has been added to the end of your content.",
    });
  };

  const handleContentImageUpload = (url: string, index: number) => {
    const currentUrls = form.getValues('contentImageUrls') || [];
    const newUrls = [...currentUrls];
    newUrls[index] = url;
    form.setValue('contentImageUrls', newUrls.filter(u => u)); // Filter out empty strings
  };


  const onSubmit = (values: NewsArticleFormValues) => {
    startTransition(async () => {
        try {
            const dataToSave = {
                ...values,
                publishedAt: values.publishedAt.toISOString(),
                contentImageUrls: values.contentImageUrls?.filter(url => url) || [],
            };

            if (isEditing) {
                const docRef = doc(firestore, 'newsArticles', articleId);
                await setDoc(docRef, dataToSave, { merge: true });
                toast({
                    title: 'Article Updated',
                    description: 'The news article has been successfully updated.',
                });
            } else {
                const colRef = collection(firestore, 'newsArticles');
                await addDoc(colRef, dataToSave);
                toast({
                    title: 'Article Created',
                    description: 'The new article has been successfully created.',
                });
            }
            router.push('/admin');
            router.refresh();
        } catch (error: any) {
            console.error("Error saving article: ", error);
            toast({
                variant: "destructive",
                title: "Save Failed",
                description: `Could not save the article. Error: ${error.message}`,
            });
        }
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>{isEditing ? 'Edit Article' : 'New Article Details'}</CardTitle>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <div className="grid md:grid-cols-3 gap-8">
                <div className="md:col-span-2 space-y-8">
                     <FormField
                      control={form.control}
                      name="title"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Title</FormLabel>
                          <FormControl>
                            <Input placeholder="Enter article title" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <div className="grid sm:grid-cols-2 gap-8">
                        <FormField
                        control={form.control}
                        name="author"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Author</FormLabel>
                            <FormControl>
                                <Input placeholder="Enter author's name" {...field} />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                        />
                        <FormField
                        control={form.control}
                        name="category"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Category</FormLabel>
                            <FormControl>
                                <Input placeholder="e.g., Academics, Athletics" {...field} />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                        />
                    </div>
                     <FormField
                      control={form.control}
                      name="excerpt"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Excerpt</FormLabel>
                          <FormControl>
                            <Textarea placeholder="A short summary of the article" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                </div>
                <div className="md:col-span-1 space-y-8">
                    <FormField
                        control={form.control}
                        name="imageUrl"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Header Image</FormLabel>
                                <FormControl>
                                    <FileUpload 
                                        onUpload={(url) => field.onChange(url)} 
                                        initialUrl={field.value}
                                    />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    <FormField
                      control={form.control}
                      name="publishedAt"
                      render={({ field }) => (
                        <FormItem className="flex flex-col">
                          <FormLabel>Published On</FormLabel>
                           <Popover>
                            <PopoverTrigger asChild>
                              <FormControl>
                                <Button
                                  variant={"outline"}
                                  className={cn(
                                    "w-full pl-3 text-left font-normal",
                                    !field.value && "text-muted-foreground"
                                  )}
                                >
                                  {field.value ? (
                                    format(field.value, "PPP")
                                  ) : (
                                    <span>Pick a date</span>
                                  )}
                                  <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                                </Button>
                              </FormControl>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0" align="start">
                              <Calendar
                                mode="single"
                                selected={field.value}
                                onSelect={field.onChange}
                                disabled={(date) =>
                                  date > new Date() || date < new Date("1900-01-01")
                                }
                                initialFocus
                              />
                            </PopoverContent>
                          </Popover>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                </div>
            </div>

            <div>
                <FormLabel>Content Images</FormLabel>
                <p className="text-sm text-muted-foreground mb-4">Upload images here to be stored with the article. You can also optionally click "Insert" to add them to your content body.</p>
                <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
                    {[...Array(4)].map((_, index) => (
                        <FormField
                            key={index}
                            control={form.control}
                            name={`contentImageUrls.${index}`}
                            render={({ field }) => (
                                <FormItem>
                                    <FormControl>
                                        <FileUpload
                                            onUpload={(url) => {
                                                field.onChange(url);
                                                handleContentImageUpload(url, index);
                                            }}
                                            initialUrl={field.value}
                                            onInsert={handleInsertImage}
                                        />
                                    </FormControl>
                                </FormItem>
                            )}
                        />
                    ))}
                </div>
            </div>
           
            <FormField
              control={form.control}
              name="content"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Content (HTML)</FormLabel>
                  <FormControl>
                    <Textarea placeholder="<h1>My Heading</h1><p>Start writing your article content here. You can use HTML tags for formatting.</p>" {...field} rows={15} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="flex justify-end gap-4">
              <Button type="button" variant="outline" onClick={() => router.back()}>
                Cancel
              </Button>
              <Button type="submit" disabled={isPending}>
                {isPending ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Saving...
                  </>
                ) : 'Save Article'}
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}

    
