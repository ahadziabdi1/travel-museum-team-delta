import { expect } from 'chai';
import sinon from 'sinon';
import esmock from 'esmock';

describe('Exhibition Controller', () => {
  let exhibitionServiceMock;
  let exhibitionController;
  let req, res;

  before(async () => {
    exhibitionServiceMock = {
      getExhibitions: sinon.stub(),
      getExhibitionById: sinon.stub(),
      createExhibition: sinon.stub()
    };

    exhibitionController = await esmock('../controllers/exhibitionController.js', {
      '../services/exhibitionsService.js': exhibitionServiceMock
    });
  });

  afterEach(() => {
    sinon.resetHistory();
  });

  describe('getAllExhibitions Controller', () => {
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
        json: sinon.spy(),
        status: sinon.stub().returnsThis()
      };
    });

    it('should return exhibitions with default query parameters', async () => {
      exhibitionServiceMock.getExhibitions.resolves(mockResult);

      await exhibitionController.getAllExhibitions(req, res);

      expect(exhibitionServiceMock.getExhibitions.calledWith({
        page: 1,
        limit: 10,
        filter: '',
        search: ''
      })).to.be.true;

      expect(res.json.calledWith({
        exhibitions: mockResult.exhibitions,
        totalExhibitions: mockResult.totalExhibitions,
        totalPages: mockResult.totalPages,
        currentPage: 1
      })).to.be.true;
    });

    it('should handle different query parameters correctly', async () => {
      req.query = { page: 2, limit: 5, filter: 'upcoming', search: 'modern' };
      exhibitionServiceMock.getExhibitions.resolves(mockResult);

      await exhibitionController.getAllExhibitions(req, res);

      expect(exhibitionServiceMock.getExhibitions.calledWith({
        page: 2,
        limit: 5,
        filter: 'upcoming',
        search: 'modern'
      })).to.be.true;

      expect(res.json.calledWith({
        exhibitions: mockResult.exhibitions,
        totalExhibitions: mockResult.totalExhibitions,
        totalPages: mockResult.totalPages,
        currentPage: 2
      })).to.be.true;
    });

    it('should use default values when optional parameters are missing', async () => {
      req.query = {};
      exhibitionServiceMock.getExhibitions.resolves(mockResult);

      await exhibitionController.getAllExhibitions(req, res);

      expect(exhibitionServiceMock.getExhibitions.calledWith({
        page: 1,
        limit: 10,
        filter: '',
        search: ''
      })).to.be.true;
    });

    it('should return 500 status when service throws an error', async () => {
      const error = new Error('Database connection failed');
      exhibitionServiceMock.getExhibitions.rejects(error);

      await exhibitionController.getAllExhibitions(req, res);

      expect(res.status.calledWith(500)).to.be.true;
      expect(res.json.calledWith({ error: 'Database connection failed' })).to.be.true;
    });

    it('should handle invalid parameter types gracefully', async () => {
      req.query = { page: 'invalid', limit: 'not-a-number' };
      exhibitionServiceMock.getExhibitions.resolves(mockResult);

      await exhibitionController.getAllExhibitions(req, res);

      expect(exhibitionServiceMock.getExhibitions.calledWith({
        page: 'invalid',
        limit: 'not-a-number',
        filter: '',
        search: ''
      })).to.be.true;
    });

    it('should handle empty results correctly', async () => {
      const emptyResult = {
        exhibitions: [],
        totalExhibitions: 0,
        totalPages: 0,
      };
      exhibitionServiceMock.getExhibitions.resolves(emptyResult);

      await exhibitionController.getAllExhibitions(req, res);

      expect(res.json.calledWith({
        exhibitions: [],
        totalExhibitions: 0,
        totalPages: 0,
        currentPage: 1
      })).to.be.true;
    });

    it('should work with only some parameters provided', async () => {
      req.query = { page: 3, search: 'art' };
      exhibitionServiceMock.getExhibitions.resolves(mockResult);

      await exhibitionController.getAllExhibitions(req, res);

      expect(exhibitionServiceMock.getExhibitions.calledWith({
        page: 3,
        limit: 10,
        filter: '',
        search: 'art'
      })).to.be.true;
    });
  });

  describe('getExhibitionById Controller', () => {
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
        json: sinon.spy(),
        status: sinon.stub().returnsThis()
      };
    });

    it('should return exhibition with valid ID', async () => {
      req.params.id = '1';
      exhibitionServiceMock.getExhibitionById.resolves(mockExhibition);

      await exhibitionController.getExhibitionById(req, res);

      expect(exhibitionServiceMock.getExhibitionById.calledWith('1')).to.be.true;
      expect(res.json.calledWith(mockExhibition)).to.be.true;
    });

    it('should handle exhibition with no paintings', async () => {
      req.params.id = '2';
      const exhibitionWithoutPaintings = {
        ...mockExhibition,
        paintings: []
      };
      exhibitionServiceMock.getExhibitionById.resolves(exhibitionWithoutPaintings);

      await exhibitionController.getExhibitionById(req, res);

      expect(res.json.calledWith(exhibitionWithoutPaintings)).to.be.true;
    });

    it('should return 404 for non-existent exhibition', async () => {
      req.params.id = '999';
      const error = new Error('Exhibition not found');
      exhibitionServiceMock.getExhibitionById.rejects(error);

      await exhibitionController.getExhibitionById(req, res);

      expect(res.status.calledWith(404)).to.be.true;
      expect(res.json.calledWith({ message: 'Exhibition not found' })).to.be.true;
    });

    it('should return 400 for missing ID parameter', async () => {
      req.params = {};

      await exhibitionController.getExhibitionById(req, res);

      expect(res.status.calledWith(400)).to.be.true;
      expect(res.json.calledWith({ message: 'Exhibition ID is required' })).to.be.true;
    });

    it('should return 500 for database error', async () => {
      req.params.id = '1';
      const error = new Error('Database connection failed');
      exhibitionServiceMock.getExhibitionById.rejects(error);

      await exhibitionController.getExhibitionById(req, res);

      expect(res.status.calledWith(500)).to.be.true;
      expect(res.json.calledWith({ message: 'Database connection failed' })).to.be.true;
    });

    it('should handle invalid ID format', async () => {
      req.params.id = '1';
      const error = new Error('Invalid ID format');
      exhibitionServiceMock.getExhibitionById.rejects(error);

      await exhibitionController.getExhibitionById(req, res);

      expect(res.status.calledWith(400)).to.be.true;
      expect(res.json.calledWith({ message: 'Invalid ID format' })).to.be.true;
    });

    it('should handle very long exhibition description', async () => {
      req.params.id = '3';
      const longDescriptionExhibition = {
        ...mockExhibition,
        exhibition_description: 'A'.repeat(5000)
      };
      exhibitionServiceMock.getExhibitionById.resolves(longDescriptionExhibition);

      await exhibitionController.getExhibitionById(req, res);

      expect(res.json.calledWith(longDescriptionExhibition)).to.be.true;
    });

    it('should handle special characters in ID', async () => {
      req.params.id = 'special@id';
      const specialCharExhibition = {
        ...mockExhibition,
        exhibition_name: 'Exhibition @#$%^'
      };
      exhibitionServiceMock.getExhibitionById.resolves(specialCharExhibition);

      await exhibitionController.getExhibitionById(req, res);

      expect(res.json.calledWith(specialCharExhibition)).to.be.true;
    });
  });

  describe('createExhibition Controller', () => {
    const mockUser = {
      id: 123,
      museum_id: 456,
      role: 'curator'
    };
    const mockExhibition = {
      exhibition_id: 1,
      exhibition_name: 'Test Exhibition',
      exhibition_description: 'Test Description',
      start_date: '2023-01-01',
      end_date: '2023-12-31',
      museum_id: 456,
      user_id: 123,
      paintings: []
    };

    beforeEach(() => {
      req = {
        body: {
          exhibition_name: 'Test Exhibition',
          exhibition_description: 'Test Description',
          start_date: '2023-01-01',
          end_date: '2023-12-31',
          painting_ids: [1, 2, 3]
        },
        user: mockUser
      };

      res = {
        json: sinon.spy(),
        status: sinon.stub().returnsThis()
      };
    });

    it('should create exhibition with valid data', async () => {
      const expectedPayload = {
        ...req.body,
        user_id: mockUser.id,
        curator_museum_id: mockUser.museum_id,
        role: mockUser.role
      };
      exhibitionServiceMock.createExhibition.resolves(mockExhibition);

      await exhibitionController.createExhibition(req, res);

      expect(exhibitionServiceMock.createExhibition.calledWith(expectedPayload)).to.be.true;
      expect(res.json.calledWith({
        message: "Created successfully",
        data: mockExhibition
      })).to.be.true;
    });

    it('should work without painting_ids', async () => {
      req.body.painting_ids = undefined;
      const expectedPayload = {
        ...req.body,
        user_id: mockUser.id,
        curator_museum_id: mockUser.museum_id,
        role: mockUser.role
      };
      exhibitionServiceMock.createExhibition.resolves(mockExhibition);

      await exhibitionController.createExhibition(req, res);

      expect(exhibitionServiceMock.createExhibition.calledWith(expectedPayload)).to.be.true;
    });

    it('should handle missing required fields', async () => {
      req.body.exhibition_name = undefined;
      const error = new Error('Missing required fields');
      exhibitionServiceMock.createExhibition.rejects(error);

      await exhibitionController.createExhibition(req, res);

      expect(res.status.calledWith(400)).to.be.true;
      expect(res.json.calledWith({ error: 'Missing required fields' })).to.be.true;
    });

    it('should handle invalid dates', async () => {
      req.body.start_date = '2020-01-01';
      const error = new Error('Invalid dates');
      exhibitionServiceMock.createExhibition.rejects(error);

      await exhibitionController.createExhibition(req, res);

      expect(res.status.calledWith(400)).to.be.true;
      expect(res.json.calledWith({ error: 'Invalid dates' })).to.be.true;
    });

    it('should handle database errors', async () => {
      const error = new Error('Database error');
      exhibitionServiceMock.createExhibition.rejects(error);

      await exhibitionController.createExhibition(req, res);

      expect(res.status.calledWith(500)).to.be.true;
      expect(res.json.calledWith({ error: 'Database error' })).to.be.true;
    });

    it('should handle duplicate exhibition name error', async () => {
      const error = new Error('Exhibition already exists');
      exhibitionServiceMock.createExhibition.rejects(error);

      await exhibitionController.createExhibition(req, res);

      expect(res.status.calledWith(409)).to.be.true;
      expect(res.json.calledWith({ error: 'Exhibition already exists' })).to.be.true;
    });

    it('should handle invalid painting_ids type', async () => {
      req.body.painting_ids = "not-an-array";
      const error = new Error('Invalid painting_ids format');
      exhibitionServiceMock.createExhibition.rejects(error);

      await exhibitionController.createExhibition(req, res);

      expect(res.status.calledWith(400)).to.be.true;
      expect(res.json.calledWith({ error: 'Invalid painting_ids format' })).to.be.true;
    });

    it('should handle empty exhibition_name', async () => {
      req.body.exhibition_name = '';
      const error = new Error('Exhibition name cannot be empty');
      exhibitionServiceMock.createExhibition.rejects(error);

      await exhibitionController.createExhibition(req, res);

      expect(res.status.calledWith(400)).to.be.true;
      expect(res.json.calledWith({ error: 'Exhibition name cannot be empty' })).to.be.true;
    });

    it('should reject publishing exhibition without paintings', async () => {
      req.body.painting_ids = [];
      req.body.is_published = true;
      const error = new Error('Cannot publish exhibition without at least one painting.');
      exhibitionServiceMock.createExhibition.rejects(error);

      await exhibitionController.createExhibition(req, res);

      expect(res.status.calledWith(400)).to.be.true;
      expect(res.json.calledWith({ error: 'Cannot publish exhibition without at least one painting.' })).to.be.true;
    });

    it('should handle start_date after end_date', async () => {
      req.body.start_date = '2023-12-31';
      req.body.end_date = '2023-01-01';
      const error = new Error('Start date cannot be after end date');
      exhibitionServiceMock.createExhibition.rejects(error);

      await exhibitionController.createExhibition(req, res);

      expect(res.status.calledWith(400)).to.be.true;
      expect(res.json.calledWith({ error: 'Start date cannot be after end date' })).to.be.true;
    });

    it('should reject user without curator role', async () => {
      req.user.role = 'visitor';
      const error = new Error('Unauthorized');
      exhibitionServiceMock.createExhibition.rejects(error);

      await exhibitionController.createExhibition(req, res);

      expect(res.status.calledWith(403)).to.be.true;
      expect(res.json.calledWith({ error: 'Unauthorized' })).to.be.true;
    });

    it('should handle missing user data', async () => {
      req.user = undefined;
      const expectedPayload = {
        ...req.body,
        user_id: undefined,
        curator_museum_id: undefined,
        role: undefined
      };
      exhibitionServiceMock.createExhibition.resolves(mockExhibition);

      await exhibitionController.createExhibition(req, res);

      expect(exhibitionServiceMock.createExhibition.calledWith(expectedPayload)).to.be.true;
    });

    it('should allow empty painting array if not published', async () => {
      req.body.painting_ids = [];
      const expectedPayload = {
        ...req.body,
        user_id: mockUser.id,
        curator_museum_id: mockUser.museum_id,
        role: mockUser.role
      };
      exhibitionServiceMock.createExhibition.resolves(mockExhibition);

      await exhibitionController.createExhibition(req, res);

      expect(exhibitionServiceMock.createExhibition.calledWith(expectedPayload)).to.be.true;
    });
  });
});