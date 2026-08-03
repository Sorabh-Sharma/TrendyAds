import { Request, Response } from 'express';
import { SearchService } from './search.service';

const searchService = new SearchService();

export class SearchController {
  async search(req: Request, res: Response) {
    try {
      // Only admins or the owner can search for NON-active ads. 
      // For simplicity, if a regular user passes `status=DRAFT`, 
      // we ignore it and only return ACTIVE unless they prove clearance.
      const isAdmin = req.user?.role === 'ADMIN';
      
      const queryParams = { ...req.query };
      
      // Force status to ACTIVE if user is not an admin attempting a specialized search
      if (!isAdmin && queryParams.status && queryParams.status !== 'ACTIVE') {
         queryParams.status = 'ACTIVE';
      }

      const results = await searchService.performSearch(queryParams);
      
      return res.status(200).json({ 
        message: 'Search completed', 
        count: results.length,
        data: results 
      });
    } catch (error: any) {
      return res.status(500).json({ message: error.message || 'Search failed' });
    }
  }
}
