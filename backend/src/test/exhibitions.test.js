import * as td from 'testdouble';
import { expect } from 'chai';

const exhibitionService = await td.replaceEsm('../services/exhibitionsService.js');
const { getAllExhibitions, getExhibitionById } = await import('../controllers/exhibitionController.js');

describe('getAllExhibitions Controller', () => {
  let req, res;
  const mockResult = {
    exhibitions: [{ id: 1, title: 'Test Exhibition' }],
    totalExhibitions: 1,
    totalPages: 1,
  };

  beforeEach(() => {
    req = {
      query: { page: 1, limit: 10, filter: '', search: '' }
    };

    res = {
      json: td.function(),
      status: td.function(() => res)
    };

    td.when(exhibitionService.getExhibitions({
      page: 1,
      limit: 10,
      filter: '',
      search: ''
    })).thenResolve(mockResult);
  });


  afterEach(() => {
    td.reset();
  });

  it('should return exhibitions with default query parameters', async () => {
    await getAllExhibitions(req, res);

    td.verify(res.json({
      exhibitions: mockResult.exhibitions,
      totalExhibitions: mockResult.totalExhibitions,
      totalPages: mockResult.totalPages,
      currentPage: 1
    }));
  });

  it('should handle different query parameters correctly', async () => {
    req.query = { page: 2, limit: 5, filter: 'upcoming', search: 'modern' };

    td.when(exhibitionService.getExhibitions({
      page: 2,
      limit: 5,
      filter: 'upcoming',
      search: 'modern'
    })).thenResolve(mockResult);

    await getAllExhibitions(req, res);

    td.verify(res.json({
      exhibitions: mockResult.exhibitions,
      totalExhibitions: mockResult.totalExhibitions,
      totalPages: mockResult.totalPages,
      currentPage: 2
    }));
  });

  it('should use default values when optional parameters are missing', async () => {
    req.query = {};

    td.when(exhibitionService.getExhibitions({
      page: 1,
      limit: 10,
      filter: '',
      search: ''
    })).thenResolve(mockResult);

    await getAllExhibitions(req, res);

    td.verify(res.json({
      exhibitions: mockResult.exhibitions,
      totalExhibitions: mockResult.totalExhibitions,
      totalPages: mockResult.totalPages,
      currentPage: 1
    }));
  });

  it('should return 500 status when service throws an error', async () => {
    const error = new Error('Database connection failed');

    td.when(res.status(500)).thenReturn(res);
    td.when(res.json({ error: 'Database connection failed' })).thenResolve();

    td.when(exhibitionService.getExhibitions(td.matchers.anything()))
      .thenReject(error);

    await getAllExhibitions(req, res);
  });

  it('should handle invalid parameter types gracefully', async () => {
    req.query = { page: 'invalid', limit: 'not-a-number' };

    // Service should handle validation, but we test the controller passes them through
    td.when(exhibitionService.getExhibitions({
      page: 'invalid',
      limit: 'not-a-number',
      filter: '',
      search: ''
    })).thenResolve(mockResult);

    await getAllExhibitions(req, res);

    td.verify(res.json(td.matchers.anything()));
  });

  it('should handle empty results correctly', async () => {
    const emptyResult = {
      exhibitions: [],
      totalExhibitions: 0,
      totalPages: 0,
    };

    td.when(exhibitionService.getExhibitions(td.matchers.anything()))
      .thenResolve(emptyResult);

    await getAllExhibitions(req, res);

    td.verify(res.json({
      exhibitions: [],
      totalExhibitions: 0,
      totalPages: 0,
      currentPage: 1
    }));
  });

  it('should work with only some parameters provided', async () => {
    req.query = { page: 3, search: 'art' }; // Missing limit and filter

    td.when(exhibitionService.getExhibitions({
      page: 3,
      limit: 10,
      filter: '',
      search: 'art'
    })).thenResolve(mockResult);

    await getAllExhibitions(req, res);

    td.verify(res.json({
      exhibitions: mockResult.exhibitions,
      totalExhibitions: mockResult.totalExhibitions,
      totalPages: mockResult.totalPages,
      currentPage: 3
    }));
  });
});

describe('getExhibitionById Controller', () => {
  let req, res;
  const mockExhibition = {
    exhibition_id: 1,
    exhibition_name: 'Modern Art Exhibition',
    exhibition_description: 'Showcasing contemporary artists',
    start_date: '2023-06-01',
    end_date: '2023-09-30',
    museum_name: 'City Art Museum',
    museum_location: 'New York',
    paintings: [
      {
        painting_id: 101,
        paintingPic_url: 'image1.jpg',
        painting_title: 'Abstract #1'
      }
    ]
  };

  beforeEach(() => {
    req = { params: {} };
    res = {
      json: td.function(),
      status: td.function()
    };
    td.when(res.status(td.matchers.anything())).thenReturn(res);
  });

  afterEach(() => td.reset());

  it('should return exhibition with valid ID', async () => {
    req.params.id = '1';
    td.when(exhibitionService.getExhibitionById('1'))
      .thenResolve(mockExhibition);

    await getExhibitionById(req, res);

    td.verify(res.json(mockExhibition));
  });

  it('should handle exhibition with no paintings', async () => {
    req.params.id = '2';
    const exhibitionWithoutPaintings = {
      ...mockExhibition,
      paintings: []
    };
    td.when(exhibitionService.getExhibitionById('2'))
      .thenResolve(exhibitionWithoutPaintings);

    await getExhibitionById(req, res);

    td.verify(res.json(exhibitionWithoutPaintings));
  });

  it('should return 404 for non-existent exhibition', async () => {
    req.params.id = '999';
    const error = new Error('Exhibition not found');
    td.when(exhibitionService.getExhibitionById('999'))
      .thenReject(error);

    await getExhibitionById(req, res);

    td.verify(res.json({ message: 'Exhibition not found' }));
  });

  it('should return 400 for missing ID parameter', async () => {
    req.params = {};

    await getExhibitionById(req, res);

    td.verify(res.json({ message: 'Exhibition ID is required' }));
  });

  it('should return 500 for database error', async () => {
    req.params.id = '1';
    const error = new Error('Database connection failed');
    td.when(exhibitionService.getExhibitionById('1'))
      .thenReject(error);

    await getExhibitionById(req, res);

    td.verify(res.json({ message: 'Database connection failed' }));
  });

  it('should handle invalid ID format', async () => {
    req.params.id = '1';
    const error = new Error('Invalid ID format');
    td.when(exhibitionService.getExhibitionById('1'))
      .thenReject(error);

    await getExhibitionById(req, res);

    td.verify(res.json({ message: 'Invalid ID format' }));
  });

  it('should handle very long exhibition description', async () => {
    req.params.id = '3';
    const longDescriptionExhibition = {
      ...mockExhibition,
      exhibition_description: 'A'.repeat(5000)
    };
    td.when(exhibitionService.getExhibitionById('3'))
      .thenResolve(longDescriptionExhibition);

    await getExhibitionById(req, res);

    td.verify(res.json(longDescriptionExhibition));
  });

  it('should handle special characters in ID', async () => {
    req.params.id = 'special@id';
    const specialCharExhibition = {
      ...mockExhibition,
      exhibition_name: 'Exhibition @#$%^'
    };
    td.when(exhibitionService.getExhibitionById('special@id'))
      .thenResolve(specialCharExhibition);

    await getExhibitionById(req, res);

    td.verify(res.json(specialCharExhibition));
  });
});