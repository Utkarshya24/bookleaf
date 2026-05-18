export interface User {
  id: string;
  email: string;
  role: 'AUTHOR' | 'ADMIN';
}

export interface Book {
  id: string;
  bookId: string;
  title: string;
  isbn?: string;
  status: string;
  totalCopiesSold: number;
  totalRoyaltyEarned: number;
}

export interface Ticket {
  id: string;
  title: string;
  description: string;
  status: 'OPEN' | 'IN_PROGRESS' | 'RESOLVED' | 'CLOSED';
  priority: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
  category: string;
  createdAt: string;
  updatedAt: string;
  authorId: string;
  assigneeId?: string;
}

export interface TicketReply {
  id: string;
  content: string;
  createdAt: string;
  userId: string;
}
