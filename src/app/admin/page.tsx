
'use client';

import { useEffect, useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { useUser, useAuth, useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { MoreVertical, PlusCircle, ChevronLeft, ChevronRight, Edit, Trash2, Mail, Users, BookHeart, MessageSquare, Building2, User, Bug, Eye, Phone } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { collection, query, orderBy, doc, deleteDoc } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import { ScrollArea } from '@/components/ui/scroll-area';
import TestimonialForm from '@/components/admin/TestimonialForm';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import { Skeleton } from '@/components/ui/skeleton';

interface NewsArticle {
  id: string;
  title: string;
  publishedAt: string;
  category: string;
  imageUrl: string;
  author: string;
}

interface Subscription {
    id: string;
    email: string;
    subscribedAt: string;
}

interface ContactSubmission {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    role: string;
    message: string;
    submittedAt: string;
}

interface TourBooking {
    id: string;
    name: string;
    email: string;
    mobile: string;
    campus: string;
    grade: string;
    date: string;
    guests: number;
    bookedAt: string;
    message?: string;
}

interface Testimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
  avatar: string;
  rating: number;
}

interface ReportedIssue {
  id: string;
  name?: string;
  email?: string;
  pageUrl: string;
  category: "typo" | "broken-link" | "functional-error" | "other";
  description: string;
  submittedAt: string;
}

const PAGE_SIZE = 5;

const TableSkeleton = ({ cols }: { cols: number }) => (
    <>
        {[...Array(PAGE_SIZE)].map((_, i) => (
            <TableRow key={i}>
                {[...Array(cols)].map((_, j) => (
                    <TableCell key={j}>
                        <Skeleton className="h-6 w-full" />
                    </TableCell>
                ))}
            </TableRow>
        ))}
    </>
);

export default function AdminPage() {
  const { user, isUserLoading } = useUser();
  const auth = useAuth();
  const firestore = useFirestore();
  const router = useRouter();
  const { toast } = useToast();
  
  const [blogPage, setBlogPage] = useState(1);
  const [subsPage, setSubsPage] = useState(1);
  const [toursPage, setToursPage] = useState(1);
  const [issuesPage, setIssuesPage] = useState(1);
  const [testimonialsPage, setTestimonialsPage] = useState(1);
  const [contactsPage, setContactsPage] = useState(1);


  const [editingTestimonial, setEditingTestimonial] = useState<Testimonial | null>(null);
  const [isTestimonialFormOpen, setIsTestimonialFormOpen] = useState(false);
  const [selectedContact, setSelectedContact] = useState<ContactSubmission | null>(null);
  const [selectedTour, setSelectedTour] = useState<TourBooking | null>(null);

  const allBlogPostsQuery = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return query(collection(firestore, 'newsArticles'), orderBy('publishedAt', 'desc'));
  }, [firestore, user]);

  const subscriptionsQuery = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return query(collection(firestore, 'subscriptions'), orderBy('subscribedAt', 'desc'));
  }, [firestore, user]);

  const tourBookingsQuery = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return query(collection(firestore, 'tourBookings'), orderBy('bookedAt', 'desc'));
  }, [firestore, user]);

  const issuesQuery = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return query(collection(firestore, 'reportedIssues'), orderBy('submittedAt', 'desc'));
  }, [firestore, user]);

  const { data: allNewsArticles, isLoading: isBlogLoading } = useCollection<NewsArticle>(allBlogPostsQuery);
  const { data: allSubscriptions, isLoading: isSubsLoading } = useCollection<Subscription>(subscriptionsQuery);
  const { data: allTourBookings, isLoading: isToursLoading } = useCollection<TourBooking>(tourBookingsQuery);
  const { data: allReportedIssues, isLoading: isIssuesLoading } = useCollection<ReportedIssue>(issuesQuery);
  
  const contactSubmissionsCollectionRef = useMemoFirebase(
    () => (firestore && user ? query(collection(firestore, 'contactUs'), orderBy('submittedAt', 'desc')) : null),
    [firestore, user]
  );
  const { data: contactSubmissions, isLoading: isContactsLoading } = useCollection<ContactSubmission>(contactSubmissionsCollectionRef);
  
  const testimonialsCollectionRef = useMemoFirebase(
    () => (firestore && user ? query(collection(firestore, 'testimonials'), orderBy('createdAt', 'desc')) : null),
    [firestore, user]
  );
  const { data: testimonials, isLoading: isTestimonialsLoading } = useCollection<Testimonial>(testimonialsCollectionRef);

  const paginatedData = <T extends {id: string}>(data: T[] | null, page: number) => {
    if (!data) return { paginated: [], total: 0, totalPages: 1 };
    const total = data.length;
    const totalPages = Math.ceil(total / PAGE_SIZE) || 1;
    const startIndex = (page - 1) * PAGE_SIZE;
    const endIndex = startIndex + PAGE_SIZE;
    return { paginated: data.slice(startIndex, endIndex), total, totalPages };
  };

  const { paginated: paginatedNewsArticles, totalPages: blogTotalPages } = paginatedData(allNewsArticles, blogPage);
  const { paginated: paginatedSubscriptions, totalPages: subsTotalPages } = paginatedData(allSubscriptions, subsPage);
  const { paginated: paginatedTourBookings, totalPages: toursTotalPages } = paginatedData(allTourBookings, toursPage);
  const { paginated: paginatedIssues, totalPages: issuesTotalPages } = paginatedData(allReportedIssues, issuesPage);
  const { paginated: paginatedTestimonials, totalPages: testimonialsTotalPages } = paginatedData(testimonials, testimonialsPage);
  
  const { paginated: paginatedContacts, totalPages: contactsTotalPages } = paginatedData(contactSubmissions, contactsPage);

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/login');
    }
  }, [user, isUserLoading, router]);

  const handleDelete = async (collectionName: string, docId: string, docName: string) => {
    if (confirm(`Are you sure you want to delete this ${docName}? This action cannot be undone.`)) {
      if (!firestore) return;
      const docRef = doc(firestore, collectionName, docId);
      try {
        await deleteDoc(docRef);
        toast({
          title: `${docName} Deleted`,
          description: `The item has been successfully deleted.`,
        });
      } catch (error) {
        console.error(`Error deleting ${docName}:`, error);
        toast({
          variant: "destructive",
          title: `Error Deleting ${docName}`,
          description: "There was a problem deleting the item. Please try again.",
        });
      }
    }
  };
  
  const handleEditTestimonialClick = (testimonial: Testimonial) => {
    setEditingTestimonial(testimonial);
    setIsTestimonialFormOpen(true);
  };

  const handleTestimonialFormSuccess = () => {
    setIsTestimonialFormOpen(false);
    setEditingTestimonial(null);
  };

  const handleSignOut = () => {
    if(!auth) return;
    auth.signOut();
  };

  if (isUserLoading || !user) {
     return (
        <div className="flex justify-center items-center h-screen bg-background">
            <div className="w-48 h-48">
                <DotLottieReact
                    src="https://lottie.host/bff071f8-d82a-441e-b06a-f6d6c4faf253/laojHJOL5A.lottie"
                    loop
                    autoplay
                />
            </div>
        </div>
    );
  }

  return (
    <div className="container mx-auto py-8 space-y-8">
      <div className="flex justify-between items-center mb-8">
        <div>
            <h1 className="text-3xl font-bold">Admin Dashboard</h1>
            <p className="text-muted-foreground">Welcome back, {user?.email || 'Admin'}</p>
        </div>
        <Button onClick={handleSignOut} variant="outline">Sign Out</Button>
      </div>

      <Tabs defaultValue="blogs">
        <TabsList className="grid w-full grid-cols-2 sm:grid-cols-3 md:grid-cols-6">
            <TabsTrigger value="blogs"><BookHeart className="mr-2 h-4 w-4"/>Blogs</TabsTrigger>
            <TabsTrigger value="testimonials"><MessageSquare className="mr-2 h-4 w-4"/>Testimonials</TabsTrigger>
            <TabsTrigger value="subscriptions"><Mail className="mr-2 h-4 w-4"/>Subscriptions</TabsTrigger>
            <TabsTrigger value="contacts"><Users className="mr-2 h-4 w-4"/>Contacts</TabsTrigger>
            <TabsTrigger value="tours"><Building2 className="mr-2 h-4 w-4"/>Tours</TabsTrigger>
            <TabsTrigger value="issues"><Bug className="mr-2 h-4 w-4"/>Issues</TabsTrigger>
        </TabsList>
        
        <TabsContent value="blogs">
            <Card>
                <CardHeader>
                <div className="flex justify-between items-center">
                    <div>
                    <CardTitle>Blog Articles</CardTitle>
                    <CardDescription>Manage your campus blogs and announcements.</CardDescription>
                    </div>
                    <Button asChild>
                    <Link href="/admin/blog/new">
                        <PlusCircle className="mr-2 h-4 w-4" />
                        Create New
                    </Link>
                    </Button>
                </div>
                </CardHeader>
                <CardContent>
                <Table>
                    <TableHeader>
                    <TableRow>
                        <TableHead>Image</TableHead>
                        <TableHead>Title</TableHead>
                        <TableHead>Author</TableHead>
                        <TableHead>Published</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                    </TableHeader>
                    <TableBody>
                    {isBlogLoading ? <TableSkeleton cols={5} /> : paginatedNewsArticles && paginatedNewsArticles.length > 0 ? (
                        paginatedNewsArticles.map((article) => (
                        <TableRow key={article.id}>
                            <TableCell>
                            <Image 
                                src={article.imageUrl} 
                                alt={article.title} 
                                width={80} 
                                height={60}
                                className="rounded-md object-cover"
                            />
                            </TableCell>
                            <TableCell className="font-medium max-w-xs truncate">{article.title}</TableCell>
                            <TableCell>{article.author || 'N/A'}</TableCell>
                            <TableCell>{new Date(article.publishedAt).toLocaleDateString()}</TableCell>
                            <TableCell className="text-right">
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="icon">
                                    <MoreVertical className="h-4 w-4" />
                                </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent>
                                <DropdownMenuItem asChild>
                                    <Link href={`/admin/blog/edit/${article.id}`}><Edit className="mr-2 h-4 w-4"/>Edit</Link>
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={() => handleDelete('newsArticles', article.id, 'article')} className="text-destructive">
                                    <Trash2 className="mr-2 h-4 w-4"/>Delete
                                </DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>
                            </TableCell>
                        </TableRow>
                        ))
                    ) : (
                        <TableRow>
                        <TableCell colSpan={5} className="text-center h-24">No blog articles found. Start by creating one!</TableCell>
                        </TableRow>
                    )}
                    </TableBody>
                </Table>
                </CardContent>
                <CardFooter className="justify-end gap-2">
                    <span className="text-sm text-muted-foreground">
                        Page {blogPage} of {blogTotalPages}
                    </span>
                    <Button variant="outline" size="icon" onClick={() => setBlogPage(p => Math.max(1, p - 1))} disabled={blogPage === 1 || blogTotalPages <= 1}>
                        <ChevronLeft className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="icon" onClick={() => setBlogPage(p => Math.min(blogTotalPages, p + 1))} disabled={blogPage === blogTotalPages || blogTotalPages <= 1}>
                        <ChevronRight className="h-4 w-4" />
                    </Button>
                </CardFooter>
            </Card>
        </TabsContent>
        
        <TabsContent value="testimonials">
            <Card>
                <CardHeader>
                    <div className="flex justify-between items-center">
                        <div>
                        <CardTitle>Testimonials</CardTitle>
                        <CardDescription>Manage testimonials displayed on the homepage.</CardDescription>
                        </div>
                        <Button onClick={() => { setEditingTestimonial(null); setIsTestimonialFormOpen(true); }}><PlusCircle className="mr-2 h-4 w-4"/>Add Testimonial</Button>
                    </div>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Avatar</TableHead>
                                <TableHead>Name</TableHead>
                                <TableHead>Role</TableHead>
                                <TableHead>Quote</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {isTestimonialsLoading ? <TableSkeleton cols={5} /> : paginatedTestimonials && paginatedTestimonials.length > 0 ? (
                                paginatedTestimonials.map((testimonial) => (
                                    <TableRow key={testimonial.id}>
                                        <TableCell>
                                            <Image src={testimonial.avatar} alt={testimonial.name} width={40} height={40} className="rounded-full" />
                                        </TableCell>
                                        <TableCell>{testimonial.name}</TableCell>
                                        <TableCell>{testimonial.role}</TableCell>
                                        <TableCell className="max-w-xs truncate">{testimonial.quote}</TableCell>
                                        <TableCell className="text-right">
                                            <DropdownMenu>
                                                <DropdownMenuTrigger asChild><Button variant="ghost" size="icon"><MoreVertical className="h-4 w-4" /></Button></DropdownMenuTrigger>
                                                <DropdownMenuContent>
                                                    <DropdownMenuItem onSelect={() => handleEditTestimonialClick(testimonial)}><Edit className="mr-2 h-4 w-4" />Edit</DropdownMenuItem>
                                                    <DropdownMenuItem onClick={() => handleDelete('testimonials', testimonial.id, 'testimonial')} className="text-destructive"><Trash2 className="mr-2 h-4 w-4"/>Delete</DropdownMenuItem>
                                                </DropdownMenuContent>
                                            </DropdownMenu>
                                        </TableCell>
                                    </TableRow>
                                ))
                            ) : (
                                <TableRow><TableCell colSpan={5} className="text-center h-24">No testimonials yet. Add one to get started!</TableCell></TableRow>
                            )}
                        </TableBody>
                    </Table>
                </CardContent>
                <CardFooter className="justify-end gap-2">
                    <span className="text-sm text-muted-foreground">
                        Page {testimonialsPage} of {testimonialsTotalPages}
                    </span>
                    <Button variant="outline" size="icon" onClick={() => setTestimonialsPage(p => Math.max(1, p - 1))} disabled={testimonialsPage === 1 || testimonialsTotalPages <= 1}>
                        <ChevronLeft className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="icon" onClick={() => setTestimonialsPage(p => Math.min(testimonialsTotalPages, p + 1))} disabled={testimonialsPage === testimonialsTotalPages || testimonialsTotalPages <= 1}>
                        <ChevronRight className="h-4 w-4" />
                    </Button>
                </CardFooter>
            </Card>
        </TabsContent>
        
        <TabsContent value="subscriptions">
            <Card>
                <CardHeader>
                    <CardTitle>Newsletter Subscriptions</CardTitle>
                    <CardDescription>Emails collected for the newsletter.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Email</TableHead>
                                <TableHead>Subscribed On</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {isSubsLoading ? <TableSkeleton cols={2} /> : paginatedSubscriptions && paginatedSubscriptions.length > 0 ? (
                                paginatedSubscriptions.map((sub) => (
                                    <TableRow key={sub.id}>
                                        <TableCell>{sub.email}</TableCell>
                                        <TableCell>{new Date(sub.subscribedAt).toLocaleDateString()}</TableCell>
                                    </TableRow>
                                ))
                            ) : (
                                <TableRow><TableCell colSpan={2} className="text-center h-24">No subscriptions yet.</TableCell></TableRow>
                            )}
                        </TableBody>
                    </Table>
                </CardContent>
                <CardFooter className="justify-end gap-2">
                    <span className="text-sm text-muted-foreground">Page {subsPage} of {subsTotalPages}</span>
                    <Button variant="outline" size="icon" onClick={() => setSubsPage(p => Math.max(1, p - 1))} disabled={subsPage === 1 || subsTotalPages <= 1}><ChevronLeft className="h-4 w-4" /></Button>
                    <Button variant="outline" size="icon" onClick={() => setSubsPage(p => Math.min(subsTotalPages, p + 1))} disabled={subsPage === subsTotalPages || subsTotalPages <= 1}><ChevronRight className="h-4 w-4" /></Button>
                </CardFooter>
            </Card>
        </TabsContent>

        <TabsContent value="contacts">
            <Card>
                <CardHeader>
                    <CardTitle>Contact Form Submissions</CardTitle>
                    <CardDescription>Messages sent via the contact us page.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Name</TableHead>
                                <TableHead>Email &amp; Phone</TableHead>
                                <TableHead>Role</TableHead>
                                <TableHead>Submitted</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {isContactsLoading ? <TableSkeleton cols={5} /> : paginatedContacts && paginatedContacts.length > 0 ? (
                                paginatedContacts.map((sub) => (
                                    <TableRow key={sub.id}>
                                        <TableCell>{sub.firstName} {sub.lastName}</TableCell>
                                        <TableCell>
                                            <div className="flex items-center gap-2 text-xs"><Mail className="h-3 w-3"/> {sub.email}</div>
                                            <div className="flex items-center gap-2 text-xs mt-1"><Phone className="h-3 w-3"/> {sub.phone}</div>
                                        </TableCell>
                                        <TableCell className="capitalize">{sub.role}</TableCell>
                                        <TableCell>{new Date(sub.submittedAt).toLocaleDateString()}</TableCell>
                                        <TableCell className="text-right">
                                            <DropdownMenu>
                                                <DropdownMenuTrigger asChild><Button variant="ghost" size="icon"><MoreVertical className="h-4 w-4" /></Button></DropdownMenuTrigger>
                                                <DropdownMenuContent>
                                                    <DropdownMenuItem onSelect={() => setSelectedContact(sub)}><Eye className="mr-2 h-4 w-4" />View Message</DropdownMenuItem>
                                                    <DropdownMenuItem onClick={() => handleDelete('contactUs', sub.id, 'submission')} className="text-destructive"><Trash2 className="mr-2 h-4 w-4" />Delete</DropdownMenuItem>
                                                </DropdownMenuContent>
                                            </DropdownMenu>
                                        </TableCell>
                                    </TableRow>
                                ))
                            ) : (
                                <TableRow><TableCell colSpan={5} className="text-center h-24">No contact submissions yet.</TableCell></TableRow>
                            )}
                        </TableBody>
                    </Table>
                </CardContent>
                 <CardFooter className="justify-end gap-2">
                    <span className="text-sm text-muted-foreground">
                        Page {contactsPage} of {contactsTotalPages}
                    </span>
                    <Button variant="outline" size="icon" onClick={() => setContactsPage(p => Math.max(1, p - 1))} disabled={contactsPage === 1 || contactsTotalPages <= 1}>
                        <ChevronLeft className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="icon" onClick={() => setContactsPage(p => Math.min(contactsTotalPages, p + 1))} disabled={contactsPage === contactsTotalPages || contactsTotalPages <= 1}>
                        <ChevronRight className="h-4 w-4" />
                    </Button>
                </CardFooter>
            </Card>
        </TabsContent>

        <TabsContent value="tours">
             <Card>
              <CardHeader>
                  <CardTitle>Tour Bookings</CardTitle>
                  <CardDescription>Campus tour requests from prospective families.</CardDescription>
              </CardHeader>
              <CardContent>
                  <Table>
                      <TableHeader>
                          <TableRow>
                              <TableHead>Name</TableHead>
                              <TableHead>Campus</TableHead>
                              <TableHead>Grade</TableHead>
                              <TableHead>Tour Date</TableHead>
                              <TableHead className="text-right">Actions</TableHead>
                          </TableRow>
                      </TableHeader>
                      <TableBody>
                          {isToursLoading ? <TableSkeleton cols={5} /> : paginatedTourBookings && paginatedTourBookings.length > 0 ? (
                              paginatedTourBookings.map((booking) => (
                                  <TableRow key={booking.id}>
                                      <TableCell>{booking.name}</TableCell>
                                      <TableCell>{booking.campus}</TableCell>
                                      <TableCell>{booking.grade}</TableCell>
                                      <TableCell>{new Date(booking.date).toLocaleDateString()}</TableCell>
                                      <TableCell className="text-right">
                                          <DropdownMenu>
                                                <DropdownMenuTrigger asChild><Button variant="ghost" size="icon"><MoreVertical className="h-4 w-4" /></Button></DropdownMenuTrigger>
                                                <DropdownMenuContent>
                                                    <DropdownMenuItem onSelect={() => setSelectedTour(booking)}><Eye className="mr-2 h-4 w-4" />View Details</DropdownMenuItem>
                                                    <DropdownMenuItem onClick={() => handleDelete('tourBookings', booking.id, 'booking')} className="text-destructive"><Trash2 className="mr-2 h-4 w-4" />Delete</DropdownMenuItem>
                                                </DropdownMenuContent>
                                            </DropdownMenu>
                                      </TableCell>
                                  </TableRow>
                              ))
                          ) : (
                              <TableRow><TableCell colSpan={5} className="text-center h-24">No tour bookings yet.</TableCell></TableRow>
                          )}
                      </TableBody>
                  </Table>
              </CardContent>
              <CardFooter className="justify-end gap-2">
                 <span className="text-sm text-muted-foreground">Page {toursPage} of {toursTotalPages}</span>
                 <Button variant="outline" size="icon" onClick={() => setToursPage(p => Math.max(1, p - 1))} disabled={toursPage === 1 || toursTotalPages <= 1}><ChevronLeft className="h-4 w-4" /></Button>
                 <Button variant="outline" size="icon" onClick={() => setToursPage(p => Math.min(toursTotalPages, p + 1))} disabled={toursPage === toursTotalPages || toursTotalPages <= 1}><ChevronRight className="h-4 w-4" /></Button>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="issues">
            <Card>
                <CardHeader>
                    <CardTitle>Reported Issues</CardTitle>
                    <CardDescription>User-submitted website issues and feedback.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Page URL</TableHead>
                                <TableHead>Category</TableHead>
                                <TableHead>Description</TableHead>
                                <TableHead>Submitted By</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {isIssuesLoading ? <TableSkeleton cols={5} /> : paginatedIssues && paginatedIssues.length > 0 ? (
                                paginatedIssues.map((issue) => (
                                    <TableRow key={issue.id}>
                                        <TableCell className="max-w-[200px] truncate"><a href={issue.pageUrl} target="_blank" rel="noopener noreferrer" className="text-primary underline">{issue.pageUrl}</a></TableCell>
                                        <TableCell className="capitalize">{issue.category.replace('-', ' ')}</TableCell>
                                        <TableCell className="max-w-xs truncate">{issue.description}</TableCell>
                                        <TableCell>{issue.name || 'Anonymous'}</TableCell>
                                        <TableCell className="text-right">
                                            <DropdownMenu>
                                                <DropdownMenuTrigger asChild><Button variant="ghost" size="icon"><MoreVertical className="h-4 w-4" /></Button></DropdownMenuTrigger>
                                                <DropdownMenuContent>
                                                    <DropdownMenuItem onSelect={() => alert(`Issue Description:\n\n${issue.description}`)}>View Description</DropdownMenuItem>
                                                    <DropdownMenuItem onClick={() => handleDelete('reportedIssues', issue.id, 'issue')} className="text-destructive"><Trash2 className="mr-2 h-4 w-4"/>Delete</DropdownMenuItem>
                                                </DropdownMenuContent>
                                            </DropdownMenu>
                                        </TableCell>
                                    </TableRow>
                                ))
                            ) : (
                                <TableRow><TableCell colSpan={5} className="text-center h-24">No issues reported. Great job!</TableCell></TableRow>
                            )}
                        </TableBody>
                    </Table>
                </CardContent>
                <CardFooter className="justify-end gap-2">
                    <span className="text-sm text-muted-foreground">Page {issuesPage} of {issuesTotalPages}</span>
                    <Button variant="outline" size="icon" onClick={() => setIssuesPage(p => Math.max(1, p - 1))} disabled={issuesPage === 1 || issuesTotalPages <= 1}><ChevronLeft className="h-4 w-4" /></Button>
                    <Button variant="outline" size="icon" onClick={() => setIssuesPage(p => Math.min(issuesTotalPages, p + 1))} disabled={issuesPage === issuesTotalPages || issuesTotalPages <= 1}><ChevronRight className="h-4 w-4" /></Button>
                </CardFooter>
            </Card>
        </TabsContent>

      </Tabs>
      
      <Dialog open={isTestimonialFormOpen} onOpenChange={setIsTestimonialFormOpen}>
        <DialogContent>
            <DialogHeader>
                <DialogTitle>{editingTestimonial ? 'Edit Testimonial' : 'Add New Testimonial'}</DialogTitle>
            </DialogHeader>
            <TestimonialForm 
                key={editingTestimonial ? editingTestimonial.id : 'new'}
                testimonialId={editingTestimonial?.id}
                defaultValues={editingTestimonial}
                onSuccess={handleTestimonialFormSuccess}
            />
        </DialogContent>
      </Dialog>
      
      <Dialog open={!!selectedContact} onOpenChange={() => setSelectedContact(null)}>
        <DialogContent>
            <DialogHeader>
                <DialogTitle>Contact Submission</DialogTitle>
                <DialogDescription>From: {selectedContact?.firstName} {selectedContact?.lastName}</DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4 text-sm">
                <p><strong>Email:</strong> {selectedContact?.email}</p>
                <p><strong>Phone:</strong> {selectedContact?.phone}</p>
                <p><strong>Role:</strong> <span className="capitalize">{selectedContact?.role}</span></p>
                <p><strong>Submitted:</strong> {selectedContact ? new Date(selectedContact.submittedAt).toLocaleString() : ''}</p>
                <div className="p-4 bg-muted rounded-md border">
                    <p className="font-semibold mb-2">Message:</p>
                    <p className="text-muted-foreground">{selectedContact?.message}</p>
                </div>
            </div>
            <DialogFooter>
                <Button variant="outline" onClick={() => setSelectedContact(null)}>Close</Button>
            </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={!!selectedTour} onOpenChange={() => setSelectedTour(null)}>
        <DialogContent>
            <DialogHeader>
                <DialogTitle>Tour Booking Details</DialogTitle>
                <DialogDescription>For: {selectedTour?.name}</DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4 text-sm">
                <p><strong>Email:</strong> {selectedTour?.email}</p>
                <p><strong>Mobile:</strong> {selectedTour?.mobile}</p>
                <p><strong>Campus:</strong> {selectedTour?.campus}</p>
                <p><strong>Grade:</strong> {selectedTour?.grade}</p>
                <p><strong>Preferred Date:</strong> {selectedTour ? new Date(selectedTour.date).toLocaleDateString() : ''}</p>
                <p><strong>Number of Guests:</strong> {selectedTour?.guests}</p>
                <p><strong>Booked On:</strong> {selectedTour ? new Date(selectedTour.bookedAt).toLocaleString() : ''}</p>
                {selectedTour?.message && (
                    <div className="p-4 bg-muted rounded-md border">
                        <p className="font-semibold mb-2">Message:</p>
                        <p className="text-muted-foreground">{selectedTour?.message}</p>
                    </div>
                )}
            </div>
            <DialogFooter>
                <Button variant="outline" onClick={() => setSelectedTour(null)}>Close</Button>
            </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
