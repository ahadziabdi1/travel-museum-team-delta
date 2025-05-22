import { expect } from 'chai';
import sinon from 'sinon';
import esmock from 'esmock';

describe('Exhibition Controller', () => {
  let exhibitionServiceMock;
  let exhibitionController;
  let req, res, next;

  before(async () => {
    exhibitionServiceMock = {
      getExhibitions: sinon.stub(),
      getExhibitionById: sinon.stub(),
      createExhibition: sinon.stub(),
      updateExhibition: sinon.stub(),
      publishExhibition: sinon.stub(),
      deleteExhibition: sinon.stub(),
      addPaintingsToExhibition: sinon.stub(),
      getPaintingsByExhibition: sinon.stub()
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

  describe('updateExhibition Controller', () => {
    const mockUser = {
      id: 123,
      museum_id: 456,
      role: 'curator'
    };
    const mockUpdatedExhibition = {
      exhibition_id: 1,
      exhibition_name: 'Updated Exhibition',
      exhibition_description: 'Updated Description',
      start_date: '2023-01-01',
      end_date: '2023-12-31',
      museum_id: 456,
      user_id: 123,
      paintings: [{ paintingPic_url: 'image1.jpg' }]
    };

    beforeEach(() => {
      req = {
        params: { id: '1' },
        body: {
          exhibition_name: 'Updated Exhibition',
          exhibition_description: 'Updated Description'
        },
        user: mockUser,
        io: { emit: sinon.spy() }
      };

      res = {
        json: sinon.spy(),
        status: sinon.stub().returnsThis()
      };
    });

    it('should update exhibition with valid data', async () => {
      exhibitionServiceMock.updateExhibition.resolves(mockUpdatedExhibition);

      await exhibitionController.updateExhibition(req, res, sinon.spy());

      expect(exhibitionServiceMock.updateExhibition.calledWith(
        '1',
        req.body
      )).to.be.true;

      expect(req.io.emit.calledWith(
        'exhibitionUpdated',
        mockUpdatedExhibition
      )).to.be.true;

      expect(res.json.calledWith(mockUpdatedExhibition)).to.be.true;
    });

    it('should handle missing ID parameter', async () => {
      req.params = {};

      await exhibitionController.updateExhibition(req, res, sinon.spy());

      expect(res.status.calledWith(400)).to.be.true;
      expect(res.json.calledWith({ message: 'Exhibition ID is required' })).to.be.true;
    });

    it('should handle invalid ID format', async () => {
      req.params.id = 'invalid';
      const error = new Error('Invalid ID format');
      exhibitionServiceMock.updateExhibition.rejects(error);

      await exhibitionController.updateExhibition(req, res, sinon.spy());

      expect(res.status.calledWith(400)).to.be.true;
      expect(res.json.calledWith({ message: 'Invalid ID format' })).to.be.true;
    });

    it('should handle empty exhibition name', async () => {
      req.body.exhibition_name = '';
      const error = new Error('Exhibition name cannot be empty');
      exhibitionServiceMock.updateExhibition.rejects(error);

      await exhibitionController.updateExhibition(req, res, sinon.spy());

      expect(res.status.calledWith(400)).to.be.true;
      expect(res.json.calledWith({ error: 'Exhibition name cannot be empty' })).to.be.true;
    });

    it('should handle invalid date range', async () => {
      req.body.start_date = '2023-12-31';
      req.body.end_date = '2023-01-01';
      const error = new Error('End date cannot be before start date');
      exhibitionServiceMock.updateExhibition.rejects(error);

      await exhibitionController.updateExhibition(req, res, sinon.spy());

      expect(res.status.calledWith(400)).to.be.true;
      expect(res.json.calledWith({ error: 'End date cannot be before start date' })).to.be.true;
    });

    it('should handle trying to publish without paintings', async () => {
      req.body.is_published = true;
      req.body.painting_ids = [];
      const error = new Error('Cannot publish exhibition without at least one painting.');
      exhibitionServiceMock.updateExhibition.rejects(error);

      await exhibitionController.updateExhibition(req, res, sinon.spy());

      expect(res.status.calledWith(400)).to.be.true;
      expect(res.json.calledWith({ error: 'Cannot publish exhibition without at least one painting.' })).to.be.true;
    });

    it('should handle exhibition not found', async () => {
      const error = new Error('Exhibition not found.');
      exhibitionServiceMock.updateExhibition.rejects(error);

      await exhibitionController.updateExhibition(req, res, sinon.spy());

      expect(res.status.calledWith(404)).to.be.true;
      expect(res.json.calledWith({ message: 'Exhibition not found.' })).to.be.true;
    });

    it('should handle empty exhibition description', async () => {
      req.body.exhibition_description = '  ';
      const error = new Error('Exhibition description cannot be empty.');
      exhibitionServiceMock.updateExhibition.rejects(error);

      await exhibitionController.updateExhibition(req, res, sinon.spy());

      expect(res.status.calledWith(400)).to.be.true;
      expect(res.json.calledWith({ error: 'Exhibition description cannot be empty.' })).to.be.true;
    })

    it('should allow unpublishing without paintings', async () => {
      req.body = {
        is_published: false,
        painting_ids: []
      };

      exhibitionServiceMock.updateExhibition.resolves(mockUpdatedExhibition);

      await exhibitionController.updateExhibition(req, res, sinon.spy());

      expect(res.status.called).to.be.false;
      expect(res.json.calledWith(mockUpdatedExhibition)).to.be.true;
    });

    it('should not call setPaintings if painting_ids is undefined', async () => {
      delete req.body.painting_ids;

      exhibitionServiceMock.updateExhibition.resolves(mockUpdatedExhibition);

      await exhibitionController.updateExhibition(req, res, sinon.spy());

      expect(res.json.calledWith(mockUpdatedExhibition)).to.be.true;
    });

    it('should handle database errors', async () => {
      const error = new Error('Database connection failed');
      exhibitionServiceMock.updateExhibition.rejects(error);

      await exhibitionController.updateExhibition(req, res, sinon.spy());

      expect(res.status.calledWith(500)).to.be.true;
      expect(res.json.calledWith({ message: 'Database connection failed' })).to.be.true;
    });

    it('should handle partial updates', async () => {
      req.body = { exhibition_description: 'New description only' };
      exhibitionServiceMock.updateExhibition.resolves({
        ...mockUpdatedExhibition,
        exhibition_description: 'New description only'
      });

      await exhibitionController.updateExhibition(req, res, sinon.spy());

      expect(exhibitionServiceMock.updateExhibition.calledWith(
        '1',
        { exhibition_description: 'New description only' }
      )).to.be.true;
    });

    it('should handle painting_ids update', async () => {
      req.body.painting_ids = [1, 2, 3];
      exhibitionServiceMock.updateExhibition.resolves(mockUpdatedExhibition);

      await exhibitionController.updateExhibition(req, res, sinon.spy());

      expect(exhibitionServiceMock.updateExhibition.calledWithMatch(
        '1',
        sinon.match.has('painting_ids', [1, 2, 3])
      )).to.be.true;
    });
  });

  describe('publishExhibition Controller', () => {
    const mockExhibition = {
      id: 1,
      title: 'Test Exhibition',
      is_published: true,
      paintings: [{ painting_id: 1 }]
    };

    beforeEach(() => {
      req = {
        params: { id: '1' },
        io: {
          emit: sinon.spy()
        }
      };

      res = {
        json: sinon.spy(),
        status: sinon.stub().returnsThis()
      };

      next = sinon.spy();
    });

    it('should publish exhibition and emit event when successful', async () => {
      exhibitionServiceMock.publishExhibition.resolves(mockExhibition);

      await exhibitionController.publishExhibition(req, res, next);

      expect(exhibitionServiceMock.publishExhibition.calledWith('1')).to.be.true;
      expect(req.io.emit.calledWith('exhibitionPublished', mockExhibition)).to.be.true;
      expect(res.json.calledWith({
        message: 'Published',
        exhibition: mockExhibition
      })).to.be.true;
      expect(next.notCalled).to.be.true;
    });

    it('should call next with error when exhibition not found', async () => {
      const error = new Error('Exhibition not found');
      exhibitionServiceMock.publishExhibition.rejects(error);

      await exhibitionController.publishExhibition(req, res, next);

      expect(exhibitionServiceMock.publishExhibition.calledWith('1')).to.be.true;
      expect(req.io.emit.notCalled).to.be.true;
      expect(res.json.notCalled).to.be.true;
      expect(next.calledWith(error)).to.be.true;
    });

    it('should call next with error when exhibition has no paintings', async () => {
      const error = new Error('Cannot publish exhibition without at least one painting/image.');
      exhibitionServiceMock.publishExhibition.rejects(error);

      await exhibitionController.publishExhibition(req, res, next);

      expect(exhibitionServiceMock.publishExhibition.calledWith('1')).to.be.true;
      expect(req.io.emit.notCalled).to.be.true;
      expect(res.json.notCalled).to.be.true;
      expect(next.calledWith(error)).to.be.true;
    });

    it('should call next with error when service throws unexpected error', async () => {
      const error = new Error('Database connection failed');
      exhibitionServiceMock.publishExhibition.rejects(error);

      await exhibitionController.publishExhibition(req, res, next);

      expect(exhibitionServiceMock.publishExhibition.calledWith('1')).to.be.true;
      expect(req.io.emit.notCalled).to.be.true;
      expect(res.json.notCalled).to.be.true;
      expect(next.calledWith(error)).to.be.true;
    });

    it('should handle missing io object gracefully', async () => {
      delete req.io;
      exhibitionServiceMock.publishExhibition.resolves(mockExhibition);

      await exhibitionController.publishExhibition(req, res, next);

      expect(exhibitionServiceMock.publishExhibition.calledWith('1')).to.be.true;
      expect(res.json.calledWith({
        message: 'Published',
        exhibition: mockExhibition
      })).to.be.true;
      expect(next.notCalled).to.be.true;
    });

    it('should handle invalid exhibition ID format', async () => {
      req.params.id = 'invalid';
      const error = new Error('Invalid exhibition ID');
      exhibitionServiceMock.publishExhibition.rejects(error);

      await exhibitionController.publishExhibition(req, res, next);

      expect(exhibitionServiceMock.publishExhibition.calledWith('invalid')).to.be.true;
      expect(req.io.emit.notCalled).to.be.true;
      expect(res.json.notCalled).to.be.true;
      expect(next.calledWith(error)).to.be.true;
    });

    it('should still send response if emit fails', async () => {
      const mockExhibition = {
        id: 1,
        title: 'Test Exhibition',
        is_published: true,
        paintings: [{ painting_id: 1 }]
      };

      exhibitionServiceMock.publishExhibition.resolves(mockExhibition);
      req.io.emit = sinon.stub().throws(new Error('Emit failed'));

      const consoleStub = sinon.stub(console, 'error');

      await exhibitionController.publishExhibition(req, res, next);

      expect(exhibitionServiceMock.publishExhibition.calledWith('1')).to.be.true;
      expect(req.io.emit.calledWith('exhibitionPublished', mockExhibition)).to.be.true;
      expect(res.json.calledWith({
        message: 'Published',
        exhibition: mockExhibition
      })).to.be.true;
      expect(next.notCalled).to.be.true;

      expect(consoleStub.calledWith('Failed to emit exhibitionPublished event:', sinon.match.instanceOf(Error))).to.be.true;

      consoleStub.restore();
    });

    it('should handle different exhibition payload structures', async () => {
      const minimalExhibition = { id: 2, is_published: true };
      exhibitionServiceMock.publishExhibition.resolves(minimalExhibition);

      await exhibitionController.publishExhibition(req, res, next);

      expect(res.json.calledWith({
        message: 'Published',
        exhibition: minimalExhibition
      })).to.be.true;
    });

    it('should handle null published exhibition', async () => {
      exhibitionServiceMock.publishExhibition.resolves(null);

      await exhibitionController.publishExhibition(req, res, next);

      expect(res.json.calledWith({
        message: 'Published',
        exhibition: null
      })).to.be.true;
    });
  });

  describe('deleteExhibition Controller', () => {
    beforeEach(() => {
      req = {
        params: { id: '123' },
        io: {
          emit: sinon.spy()
        }
      };
      res = {
        json: sinon.spy(),
        status: sinon.stub().returnsThis()
      };
      next = sinon.spy();
    });

    it('should successfully delete an exhibition and emit event', async () => {
      exhibitionServiceMock.deleteExhibition.resolves({ message: 'Exhibition deleted successfully', id: '123' });

      await exhibitionController.deleteExhibition(req, res, next);

      expect(exhibitionServiceMock.deleteExhibition.calledWith('123')).to.be.true;
      expect(req.io.emit.calledWith('exhibitionDeleted', '123')).to.be.true;
      expect(res.json.calledWith({ message: 'Deleted' })).to.be.true;
      expect(next.notCalled).to.be.true;
    });

    it('should handle when exhibition is not found', async () => {
      const error = new Error('Exhibition with ID 123 not found');
      exhibitionServiceMock.deleteExhibition.rejects(error);

      await exhibitionController.deleteExhibition(req, res, next);

      expect(exhibitionServiceMock.deleteExhibition.calledWith('123')).to.be.true;
      expect(req.io.emit.notCalled).to.be.true;
      expect(res.json.notCalled).to.be.true;
      expect(next.calledWith(error)).to.be.true;
    });

    it('should handle database errors', async () => {
      const error = new Error('Database connection failed');
      exhibitionServiceMock.deleteExhibition.rejects(error);

      await exhibitionController.deleteExhibition(req, res, next);

      expect(exhibitionServiceMock.deleteExhibition.calledWith('123')).to.be.true;
      expect(req.io.emit.notCalled).to.be.true;
      expect(res.json.notCalled).to.be.true;
      expect(next.calledWith(error)).to.be.true;
    });

    it('should handle missing id parameter', async () => {
      req.params.id = undefined;

      await exhibitionController.deleteExhibition(req, res, next);

      expect(exhibitionServiceMock.deleteExhibition.calledWith(undefined)).to.be.true;
    });

    it('should handle invalid UUID format for exhibition ID', async () => {
      req.params.id = 'invalid-id-format';
      const error = new Error('Invalid exhibition ID format');
      error.statusCode = 400;
      exhibitionServiceMock.deleteExhibition.rejects(error);

      await exhibitionController.deleteExhibition(req, res, next);

      expect(exhibitionServiceMock.deleteExhibition.calledWith('invalid-id-format')).to.be.true;
      expect(next.calledWith(sinon.match.instanceOf(Error))).to.be.true;
      expect(next.args[0][0].statusCode).to.equal(400);
    });

    it('should handle empty ID string', async () => {
      req.params.id = '';
      const error = new Error('Exhibition ID cannot be empty');
      error.statusCode = 400;
      exhibitionServiceMock.deleteExhibition.rejects(error);

      await exhibitionController.deleteExhibition(req, res, next);

      expect(next.calledWith(sinon.match.instanceOf(Error))).to.be.true;
      expect(next.args[0][0].message).to.include('empty');
    });

    it('should not emit socket event if deletion fails', async () => {
      const error = new Error('Deletion failed');
      exhibitionServiceMock.deleteExhibition.rejects(error);

      await exhibitionController.deleteExhibition(req, res, next);

      expect(req.io.emit.notCalled).to.be.true;
    });

    it('should handle unauthorized deletion attempts', async () => {
      const error = new Error('Unauthorized');
      error.statusCode = 403;
      exhibitionServiceMock.deleteExhibition.rejects(error);

      await exhibitionController.deleteExhibition(req, res, next);

      expect(next.calledWith(sinon.match({ statusCode: 403 }))).to.be.true;
    });

    it('should handle "not found" with 404 status', async () => {
      const error = new Error('Exhibition not found');
      error.statusCode = 404;
      exhibitionServiceMock.deleteExhibition.rejects(error);

      await exhibitionController.deleteExhibition(req, res, next);

      expect(next.calledWith(sinon.match({ statusCode: 404 }))).to.be.true;
    });

    it('should handle numeric ID (if your system supports it)', async () => {
      req.params.id = '456';
      exhibitionServiceMock.deleteExhibition.resolves({ message: 'Deleted', id: 456 });

      await exhibitionController.deleteExhibition(req, res, next);

      expect(exhibitionServiceMock.deleteExhibition.calledWith('456')).to.be.true;
      expect(req.io.emit.calledWith('exhibitionDeleted', '456')).to.be.true;
    });

    it('should handle very long IDs (if applicable)', async () => {
      const longId = 'a'.repeat(256);
      req.params.id = longId;
      const error = new Error('ID too long');
      exhibitionServiceMock.deleteExhibition.rejects(error);

      await exhibitionController.deleteExhibition(req, res, next);

      expect(next.calledWith(sinon.match.instanceOf(Error))).to.be.true;
    });

    it('should return correct response format on success', async () => {
      exhibitionServiceMock.deleteExhibition.resolves({ message: 'Exhibition deleted successfully', id: '123' });

      await exhibitionController.deleteExhibition(req, res, next);

      expect(res.json.calledOnce).to.be.true;
      const response = res.json.args[0][0];
      expect(response).to.be.an('object');
      expect(response).to.have.property('message', 'Deleted');
    });

    it('should not include sensitive data in response', async () => {
      exhibitionServiceMock.deleteExhibition.resolves({
        message: 'Deleted',
        id: '123',
        sensitiveInfo: 'should_not_be_in_response'
      });

      await exhibitionController.deleteExhibition(req, res, next);

      const response = res.json.args[0][0];
      expect(response).to.not.have.property('sensitiveInfo');
    });
  });

  describe('addPaintingsToExhibition Controller', () => {
    beforeEach(() => {
      req = {
        body: {
          exhibition_id: 1,
          painting_ids: [101, 102, 103]
        },
        io: {
          emit: sinon.spy()
        }
      };

      res = {
        json: sinon.spy(),
        status: sinon.stub().returnsThis()
      };

      next = sinon.spy();
    });

    it('should add paintings to exhibition and emit socket event', async () => {
      exhibitionServiceMock.addPaintingsToExhibition.resolves();

      await exhibitionController.addPaintingsToExhibition(req, res, next);

      expect(exhibitionServiceMock.addPaintingsToExhibition.calledWith(
        1,
        [101, 102, 103]
      )).to.be.true;

      expect(req.io.emit.calledWith('paintingsAddedToExhibition', {
        exhibitionId: 1,
        paintingIds: [101, 102, 103]
      })).to.be.true;

      expect(res.json.calledWith({ message: 'Paintings added' })).to.be.true;
      expect(next.notCalled).to.be.true;
    });

    it('should call next with error when service throws', async () => {
      const error = new Error('Database error');
      exhibitionServiceMock.addPaintingsToExhibition.rejects(error);

      await exhibitionController.addPaintingsToExhibition(req, res, next);

      expect(next.calledWith(error)).to.be.true;
      expect(res.json.notCalled).to.be.true;
      expect(req.io.emit.notCalled).to.be.true;
    });

    it('should handle missing exhibition_id', async () => {
      delete req.body.exhibition_id;
      const error = new Error('Exhibition not found');
      exhibitionServiceMock.addPaintingsToExhibition.rejects(error);

      await exhibitionController.addPaintingsToExhibition(req, res, next);

      expect(next.called).to.be.true;
      expect(res.json.notCalled).to.be.true;
    });

    it('should handle empty painting_ids array', async () => {
      req.body.painting_ids = [];
      const error = new Error('painting_ids must be a non-empty array');
      exhibitionServiceMock.addPaintingsToExhibition.rejects(error);

      await exhibitionController.addPaintingsToExhibition(req, res, next);

      expect(next.calledWith(error)).to.be.true;
      expect(res.json.notCalled).to.be.true;
    });

    it('should handle non-array painting_ids', async () => {
      req.body.painting_ids = 'not-an-array';
      const error = new Error('painting_ids must be a non-empty array');
      exhibitionServiceMock.addPaintingsToExhibition.rejects(error);

      await exhibitionController.addPaintingsToExhibition(req, res, next);

      expect(next.calledWith(error)).to.be.true;
      expect(res.json.notCalled).to.be.true;
    });
  });

  describe('getPaintingsByExhibition Controller', () => {
    const mockPaintings = [
      { painting_id: 1, paintingPic_url: 'url1', painting_title: 'Painting 1' },
      { painting_id: 2, paintingPic_url: 'url2', painting_title: 'Painting 2' }
    ];

    let validationResultStub;
    before(async () => {
      // Add this to your existing before hook
      validationResultStub = {
        isEmpty: sinon.stub(),
        array: sinon.stub()
      };

      exhibitionController = await esmock('../controllers/exhibitionController.js', {
        '../services/exhibitionsService.js': exhibitionServiceMock,
        'express-validator': {
          validationResult: sinon.stub().returns(validationResultStub)
        }
      });
    });

    beforeEach(() => {
      req = {
        params: { id: '1' },
        query: {}
      };
      res = {
        json: sinon.spy(),
        status: sinon.stub().returnsThis()
      };
      next = sinon.spy();

      validationResultStub.isEmpty.returns(true);
      validationResultStub.array.returns([]);
    });

    it('should return paintings with default pagination', async () => {
      const mockResult = {
        paintings: mockPaintings,
        total: 2
      };
      exhibitionServiceMock.getPaintingsByExhibition.resolves(mockResult);

      await exhibitionController.getPaintingsByExhibition(req, res, next);

      expect(exhibitionServiceMock.getPaintingsByExhibition.calledWith(
        1, // exhibitionId
        1, // default page
        6  // default limit
      )).to.be.true;

      expect(res.json.calledWith(mockResult)).to.be.true;
      expect(next.notCalled).to.be.true;
    });

    it('should use provided pagination parameters', async () => {
      req.query = { page: '2', limit: '10' };
      const mockResult = {
        paintings: mockPaintings,
        total: 12
      };
      exhibitionServiceMock.getPaintingsByExhibition.resolves(mockResult);

      await exhibitionController.getPaintingsByExhibition(req, res, next);

      expect(exhibitionServiceMock.getPaintingsByExhibition.calledWith(
        1, // exhibitionId
        2, // page from query
        10 // limit from query
      )).to.be.true;

      expect(res.json.calledWith(mockResult)).to.be.true;
    });

    it('should handle invalid exhibition ID', async () => {
      req.params.id = 'invalid';
      const mockErrors = [{ msg: 'Invalid value', param: 'id', location: 'params' }];

      // Setup validation to fail
      validationResultStub.isEmpty.returns(false);
      validationResultStub.array.returns(mockErrors);

      await exhibitionController.getPaintingsByExhibition(req, res, next);

      expect(res.status.calledWith(400)).to.be.true;
      expect(res.json.calledWith({ errors: mockErrors })).to.be.true;
      expect(exhibitionServiceMock.getPaintingsByExhibition.notCalled).to.be.true;
    });

    it('should handle service errors', async () => {
      const error = new Error('Database error');
      exhibitionServiceMock.getPaintingsByExhibition.rejects(error);

      await exhibitionController.getPaintingsByExhibition(req, res, next);

      expect(next.calledWith(error)).to.be.true;
      expect(res.json.notCalled).to.be.true;
    });

    it('should handle empty results', async () => {
      const mockResult = {
        paintings: [],
        total: 0
      };
      exhibitionServiceMock.getPaintingsByExhibition.resolves(mockResult);

      await exhibitionController.getPaintingsByExhibition(req, res, next);

      expect(res.json.calledWith(mockResult)).to.be.true;
      expect(next.notCalled).to.be.true;
    });

    it('should handle negative page and limit values', async () => {
      req.query = { page: '-1', limit: '-5' };
      const mockResult = {
        paintings: mockPaintings,
        total: 2
      };
      exhibitionServiceMock.getPaintingsByExhibition.resolves(mockResult);

      await exhibitionController.getPaintingsByExhibition(req, res, next);

      expect(exhibitionServiceMock.getPaintingsByExhibition.calledWith(
        1,
        -1,
        -5
      )).to.be.true;
    });
  });
});