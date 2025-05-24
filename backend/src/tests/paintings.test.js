import { expect } from 'chai';
import sinon from 'sinon';
import * as paintingController from '../controllers/paintingsController.js';
import paintingService from '../services/paintingsService.js';

describe('paintingController.createPainting', () => {
    let req, res, sandbox;

    beforeEach(() => {
        sandbox = sinon.createSandbox();
        req = {
            body: {
                artist_id: 1,
                painting_title: 'Test Painting',
                year: 2020,
                medium: 'Oil',
                dimensions: '60x90',
                painting_description: 'A beautiful landscape',
                painting_location: 'Gallery A',
                style: 'Impressionism',
                museum_id: 1,
                paintingPic_url: '/uploads/test.jpg'
            },
            file: null,
            user: { id: 42 },
            io: { emit: sandbox.spy() }
        };
        res = {
            status: sandbox.stub().returnsThis(),
            json: sandbox.stub()
        };
    });

    afterEach(() => {
        sandbox.restore();
    });

    it('should create painting with provided URL and return 201', async () => {
        const created = { painting_id: 123 };
        sandbox.stub(paintingService, 'createPainting').resolves(created);

        await paintingController.createPainting(req, res);

        expect(paintingService.createPainting.calledOnce).to.be.true;
        expect(res.status.calledWith(201)).to.be.true;
        expect(res.json.calledWithMatch({
            message: 'Painting created successfully',
            painting_id: 123
        })).to.be.true;
        expect(req.io.emit.calledWith('paintingCreated', created)).to.be.true;
    });

    it('should create painting with uploaded file', async () => {
        req.file = { filename: 'upload.jpg' };
        const created = { painting_id: 124 };
        sandbox.stub(paintingService, 'createPainting').resolves(created);

        await paintingController.createPainting(req, res);

        const calledWith = paintingService.createPainting.getCall(0).args[0];
        expect(calledWith.paintingPic_url).to.equal('/uploads/upload.jpg');
        expect(res.status.calledWith(201)).to.be.true;
        expect(req.io.emit.calledWith('paintingCreated', created)).to.be.true;
    });

    it('should return 422 if validation fails', async () => {
        const validationError = {
            status: 422,
            message: 'Validation failed',
            details: { painting_title: 'Required' }
        };
        sandbox.stub(paintingService, 'createPainting').rejects(validationError);

        await paintingController.createPainting(req, res);

        expect(res.status.calledWith(422)).to.be.true;
        expect(res.json.calledWithMatch({
            success: false,
            message: 'Validation failed',
            errors: { painting_title: 'Required' }
        })).to.be.true;
    });

    it('should return 409 if painting with title or image already exists', async () => {
        const conflict = {
            status: 409,
            message: 'A painting with that title already exists'
        };
        sandbox.stub(paintingService, 'createPainting').rejects(conflict);

        await paintingController.createPainting(req, res);

        expect(res.status.calledWith(409)).to.be.true;
        expect(res.json.calledWithMatch({
            success: false,
            message: conflict.message
        })).to.be.true;
    });

    it('should return 500 on unexpected error', async () => {
        const error = new Error('Database connection lost');
        sandbox.stub(paintingService, 'createPainting').rejects(error);

        await paintingController.createPainting(req, res);

        expect(res.status.calledWith(500)).to.be.true;

        const jsonResponse = res.json.getCall(0).args[0];
        expect(jsonResponse.success).to.be.false;
        expect(jsonResponse.message).to.equal('Database connection lost');
    });

    it('should not crash if req.io is undefined', async () => {
        req.io = undefined;
        const created = { painting_id: 777 };
        sandbox.stub(paintingService, 'createPainting').resolves(created);

        await paintingController.createPainting(req, res);

        expect(res.status.calledWith(201)).to.be.true;
        expect(res.json.calledWithMatch({ painting_id: 777 })).to.be.true;
    });
});

describe('paintingController.updatePainting', () => {
    let req, res, sandbox;

    beforeEach(() => {
        sandbox = sinon.createSandbox();

        req = {
            params: { id: '123' },
            body: {
                artist_id: 1,
                painting_title: 'Updated Title',
                year: 2022,
                medium: 'Acrylic',
                dimensions: '40x60',
                painting_description: 'New description',
                painting_location: 'Main Hall',
                style: 'Abstract',
                museum_id: 1,
                paintingPic_url: '/uploads/original.jpg'
            },
            file: null,
            io: { emit: sandbox.spy() }
        };

        res = {
            status: sandbox.stub().returnsThis(),
            json: sandbox.stub()
        };
    });

    afterEach(() => {
        sandbox.restore();
    });

    it('should update painting with uploaded file', async () => {
        req.file = { filename: 'updated.jpg' };

        const updated = { painting_id: 123 };
        sandbox.stub(paintingService, 'updatePainting').resolves(updated);

        await paintingController.updatePainting(req, res);

        const data = paintingService.updatePainting.getCall(0).args[1];
        expect(data.paintingPic_url).to.equal('/uploads/updated.jpg');
        expect(res.status.calledWith(200)).to.be.true;
        expect(res.json.calledWith(updated)).to.be.true;
        expect(req.io.emit.calledWith('paintingUpdated', updated)).to.be.true;
    });

    it('should update painting with paintingPic_url from body', async () => {
        const updated = { painting_id: 124 };
        sandbox.stub(paintingService, 'updatePainting').resolves(updated);

        await paintingController.updatePainting(req, res);

        const args = paintingService.updatePainting.getCall(0).args[1];
        expect(args.paintingPic_url).to.equal('/uploads/original.jpg');
        expect(res.status.calledWith(200)).to.be.true;
        expect(req.io.emit.calledWith('paintingUpdated', updated)).to.be.true;
    });

    it('should handle null image if both file and bodyPicUrl are undefined', async () => {
        req.body.paintingPic_url = undefined;

        const updated = { painting_id: 125 };
        sandbox.stub(paintingService, 'updatePainting').resolves(updated);

        await paintingController.updatePainting(req, res);

        const data = paintingService.updatePainting.getCall(0).args[1];
        expect(data).to.not.have.property('paintingPic_url'); // should not include it
        expect(res.status.calledWith(200)).to.be.true;
        expect(res.json.calledWith(updated)).to.be.true;
    });

    it('should return 422 if validation fails', async () => {
        const error = {
            status: 422,
            message: 'Validation failed',
            details: { painting_title: 'Required' }
        };

        sandbox.stub(paintingService, 'updatePainting').rejects(error);

        await paintingController.updatePainting(req, res);

        expect(res.status.calledWith(422)).to.be.true;
        expect(res.json.calledWithMatch({
            success: false,
            message: 'Validation failed',
            errors: error.details
        })).to.be.true;
    });

    it('should return 409 on title or image conflict', async () => {
        const conflict = { status: 409, message: 'Painting with that title already exists' };
        sandbox.stub(paintingService, 'updatePainting').rejects(conflict);

        await paintingController.updatePainting(req, res);

        expect(res.status.calledWith(409)).to.be.true;
        expect(res.json.calledWithMatch({
            success: false,
            message: conflict.message
        })).to.be.true;
    });

    it('should return 500 on unexpected error', async () => {
        const unexpected = new Error('Database crash');
        sandbox.stub(paintingService, 'updatePainting').rejects(unexpected);

        await paintingController.updatePainting(req, res);

        expect(res.status.calledWith(500)).to.be.true;
        expect(res.json.calledWithMatch({
            success: false,
            message: 'Database crash'
        })).to.be.true;
    });

    it('should not crash if req.io is undefined', async () => {
        req.io = undefined;
        const updated = { painting_id: 126 };
        sandbox.stub(paintingService, 'updatePainting').resolves(updated);

        await paintingController.updatePainting(req, res);

        expect(res.status.calledWith(200)).to.be.true;
        expect(res.json.calledWith(updated)).to.be.true;
    });
});

describe('paintingController.deletePainting', () => {
    let req, res, sandbox;

    beforeEach(() => {
        sandbox = sinon.createSandbox();

        req = {
            params: { id: '123' },
            io: { emit: sandbox.spy() }
        };

        res = {
            status: sandbox.stub().returnsThis(),
            json: sandbox.stub()
        };
    });

    afterEach(() => {
        sandbox.restore();
    });

    it('should delete painting and emit event', async () => {
        const deletedPainting = { painting_id: 123, painting_title: 'Deleted' };
        sandbox.stub(paintingService, 'deletePainting').resolves(deletedPainting);

        await paintingController.deletePainting(req, res);

        expect(paintingService.deletePainting.calledWith('123')).to.be.true;
        expect(req.io.emit.calledWith('paintingDeleted', '123')).to.be.true;
        expect(res.status.calledWith(200)).to.be.true;
        expect(res.json.calledWithMatch({
            message: 'Painting deleted successfully.',
            deletedPainting
        })).to.be.true;
    });

    it('should handle missing req.io without crashing', async () => {
        req.io = undefined;
        const deletedPainting = { painting_id: 124 };
        sandbox.stub(paintingService, 'deletePainting').resolves(deletedPainting);

        await paintingController.deletePainting(req, res);

        expect(res.status.calledWith(200)).to.be.true;
        expect(res.json.calledWithMatch({
            message: 'Painting deleted successfully.',
            deletedPainting
        })).to.be.true;
    });

    it('should return 404 if painting not found', async () => {
        const notFoundError = { status: 404, message: 'Painting not found' };
        sandbox.stub(paintingService, 'deletePainting').rejects(notFoundError);

        await paintingController.deletePainting(req, res);

        expect(res.status.calledWith(404)).to.be.true;
        expect(res.json.calledWithMatch({
            success: false,
            message: 'Painting not found'
        })).to.be.true;
    });

    it('should return 500 on unexpected error', async () => {
        const unexpected = new Error('Database failure');
        sandbox.stub(paintingService, 'deletePainting').rejects(unexpected);

        await paintingController.deletePainting(req, res);

        expect(res.status.calledWith(500)).to.be.true;
        expect(res.json.calledWithMatch({
            success: false,
            message: 'Database failure'
        })).to.be.true;
    });
});

describe('paintingController.getAllPaintings', () => {
    let req, res, sandbox;

    beforeEach(() => {
        sandbox = sinon.createSandbox();

        req = {
            query: {}  // default query object
        };

        res = {
            status: sandbox.stub().returnsThis(),
            json: sandbox.stub()
        };
    });

    afterEach(() => {
        sandbox.restore();
    });

    it('should return 200 and default paginated paintings', async () => {
        const fakeResult = {
            data: [{ painting_id: 1, painting_title: 'Sky' }],
            total: 1
        };

        const stub = sandbox.stub(paintingService, 'getAllPaintings').resolves(fakeResult);

        await paintingController.getAllPaintings(req, res);

        expect(stub.calledWith(1, 6, '')).to.be.true;
        expect(res.status.calledWith(200)).to.be.true;
        expect(res.json.calledWith(fakeResult)).to.be.true;
    });

    it('should pass custom pagination and search query params', async () => {
        req.query = { page: '3', limit: '10', search: 'landscape' };

        const fakeResult = { data: [], total: 0 };
        const stub = sandbox.stub(paintingService, 'getAllPaintings').resolves(fakeResult);

        await paintingController.getAllPaintings(req, res);

        expect(stub.calledWith(3, 10, 'landscape')).to.be.true;
        expect(res.status.calledWith(200)).to.be.true;
        expect(res.json.calledWith(fakeResult)).to.be.true;
    });

    it('should handle empty search term correctly', async () => {
        req.query = { search: '' };

        const fakeResult = { data: [], total: 0 };
        sandbox.stub(paintingService, 'getAllPaintings').resolves(fakeResult);

        await paintingController.getAllPaintings(req, res);

        expect(res.status.calledWith(200)).to.be.true;
        expect(res.json.calledWith(fakeResult)).to.be.true;
    });

    it('should return 500 if service throws an error', async () => {
        const error = new Error('Database error');
        sandbox.stub(paintingService, 'getAllPaintings').rejects(error);

        await paintingController.getAllPaintings(req, res);

        expect(res.status.calledWith(500)).to.be.true;
        expect(res.json.calledWithMatch({ error: 'Database error' })).to.be.true;
    });
});


describe('paintingController.getPaintingById', () => {
    let req, res, sandbox;

    beforeEach(() => {
        sandbox = sinon.createSandbox();

        req = {
            params: { id: '1' }
        };

        res = {
            status: sandbox.stub().returnsThis(),
            json: sandbox.stub()
        };
    });

    afterEach(() => {
        sandbox.restore();
    });

    it('should return 200 and all paintings if id === "all"', async () => {
        req.params.id = 'all';
        const allPaintings = { data: [{ painting_id: 1 }, { painting_id: 2 }] };
        const stub = sandbox.stub(paintingService, 'getAllPaintings').resolves(allPaintings);

        await paintingController.getPaintingById(req, res);

        expect(stub.calledOnce).to.be.true;
        expect(res.status.calledWith(200)).to.be.true;
        expect(res.json.calledWith(allPaintings)).to.be.true;
    });

    it('should return 200 and the painting by ID', async () => {
        const painting = { painting_id: 5, painting_title: 'Sunset' };
        const stub = sandbox.stub(paintingService, 'getPaintingById').resolves(painting);

        await paintingController.getPaintingById(req, res);

        expect(stub.calledWith(1)).to.be.true;
        expect(res.status.calledWith(200)).to.be.true;
        expect(res.json.calledWith(painting)).to.be.true;
    });

    it('should return 404 if painting is not found', async () => {
        const err = { status: 404, message: 'Painting not found' };
        sandbox.stub(paintingService, 'getPaintingById').rejects(err);

        await paintingController.getPaintingById(req, res);

        expect(res.status.calledWith(404)).to.be.true;
        expect(res.json.calledWithMatch({
            success: false,
            message: 'Painting not found'
        })).to.be.true;
    });

    it('should return 500 on unexpected error', async () => {
        const err = new Error('Something failed');
        sandbox.stub(paintingService, 'getPaintingById').rejects(err);

        await paintingController.getPaintingById(req, res);

        expect(res.status.calledWith(500)).to.be.true;
        expect(res.json.calledWithMatch({
            success: false,
            message: 'Something failed'
        })).to.be.true;
    });
});

describe('paintingController.getPaintingsByUser', () => {
    let req, res, sandbox;

    beforeEach(() => {
        sandbox = sinon.createSandbox();

        req = {
            params: { userId: '42' },
            id: 42,
            role: 'curator'
        };

        res = {
            status: sandbox.stub().returnsThis(),
            json: sandbox.stub()
        };
    });

    afterEach(() => {
        sandbox.restore();
    });

    it('should return 200 and paintings for the requesting user', async () => {
        const fakePaintings = [{ painting_id: 1 }, { painting_id: 2 }];
        const stub = sandbox.stub(paintingService, 'getPaintingsByUser').resolves(fakePaintings);

        await paintingController.getPaintingsByUser(req, res);

        expect(stub.calledWith(42)).to.be.true;
        expect(res.status.calledWith(200)).to.be.true;
        expect(res.json.calledWith(fakePaintings)).to.be.true;
    });

    it('should return 200 and paintings when requester is admin', async () => {
        req.id = 7;
        req.role = 'admin';

        const fakePaintings = [{ painting_id: 10 }];
        const stub = sandbox.stub(paintingService, 'getPaintingsByUser').resolves(fakePaintings);

        await paintingController.getPaintingsByUser(req, res);

        expect(stub.calledWith(42)).to.be.true;
        expect(res.status.calledWith(200)).to.be.true;
        expect(res.json.calledWith(fakePaintings)).to.be.true;
    });

    it('should return 403 if user tries to access someone else\'s data', async () => {
        req.id = 7;         // non-admin
        req.role = 'curator';

        await paintingController.getPaintingsByUser(req, res);

        expect(res.status.calledWith(403)).to.be.true;
        expect(res.json.calledWithMatch({ message: 'Access denied' })).to.be.true;
    });

    it('should return 500 if the service throws an error', async () => {
        const error = new Error('DB failure');
        sandbox.stub(paintingService, 'getPaintingsByUser').rejects(error);

        await paintingController.getPaintingsByUser(req, res);

        expect(res.status.calledWith(500)).to.be.true;
        expect(res.json.calledWithMatch({
            success: false,
            message: 'DB failure'
        })).to.be.true;
    });
});

describe('paintingController.getDistinctStyles', () => {
    let req, res, sandbox;

    beforeEach(() => {
        sandbox = sinon.createSandbox();
        req = {};
        res = {
            status: sandbox.stub().returnsThis(),
            json: sandbox.stub()
        };
    });

    afterEach(() => {
        sandbox.restore();
    });

    it('should return 200 and a list of styles', async () => {
        const mockStyles = ['Impressionism', 'Cubism', 'Realism'];
        sandbox.stub(paintingService, 'getUniqueStyles').resolves(mockStyles);

        await paintingController.getDistinctStyles(req, res);

        expect(res.status.calledWith(200)).to.be.true;
        expect(res.json.calledWith(mockStyles)).to.be.true;
    });

    it('should return 200 and an empty array if no styles are found', async () => {
        sandbox.stub(paintingService, 'getUniqueStyles').resolves([]);

        await paintingController.getDistinctStyles(req, res);

        expect(res.status.calledWith(200)).to.be.true;
        expect(res.json.calledWith([])).to.be.true;
    });

    it('should return 500 and error message if service throws', async () => {
        const error = new Error('Database error');
        sandbox.stub(paintingService, 'getUniqueStyles').rejects(error);

        await paintingController.getDistinctStyles(req, res);

        expect(res.status.calledWith(500)).to.be.true;
        expect(res.json.calledWithMatch({
            success: false,
            message: 'Database error'
        })).to.be.true;
    });
});

describe('paintingController.getPaintingsByStyle', () => {
    let req, res, sandbox;

    beforeEach(() => {
        sandbox = sinon.createSandbox();
        req = {
            params: { style: 'Impressionism' },
            query: {
                page: '2',
                limit: '10',
                search: 'landscape'
            }
        };
        res = {
            status: sandbox.stub().returnsThis(),
            json: sandbox.stub()
        };
    });

    afterEach(() => {
        sandbox.restore();
    });

    it('should return 200 and painting list when data exists', async () => {
        const result = { data: [{ painting_id: 1, title: 'Sunset' }], total: 1 };
        sandbox.stub(paintingService, 'getPaintingsByStyle').resolves(result);

        await paintingController.getPaintingsByStyle(req, res);

        expect(paintingService.getPaintingsByStyle.calledWith(2, 10, 'landscape', 'impressionism')).to.be.true;
        expect(res.status.calledWith(200)).to.be.true;
        expect(res.json.calledWith(result)).to.be.true;
    });

    it('should fallback to default values if query is missing', async () => {
        req.params.style = undefined;
        req.query = {};

        const result = { data: [], total: 0 };
        sandbox.stub(paintingService, 'getPaintingsByStyle').resolves(result);

        await paintingController.getPaintingsByStyle(req, res);

        expect(paintingService.getPaintingsByStyle.calledWith(1, 6, '', '')).to.be.true;
        expect(res.status.calledWith(200)).to.be.true;
        expect(res.json.calledWith(result)).to.be.true;
    });

    it('should return 500 if paintingService throws an error', async () => {
        const error = new Error('DB connection error');
        sandbox.stub(paintingService, 'getPaintingsByStyle').rejects(error);

        await paintingController.getPaintingsByStyle(req, res);

        expect(res.status.calledWith(500)).to.be.true;
        expect(res.json.calledWithMatch({
            success: false,
            message: 'DB connection error'
        })).to.be.true;
    });
});


describe('paintingController.getDashboardPaintings', () => {
    let req, res, sandbox;

    beforeEach(() => {
        sandbox = sinon.createSandbox();
        req = {
            query: {
                page: '2',
                limit: '5',
                search: 'sunset',
                artistId: '12',
                style: 'realism'
            },
            user: {
                id: 100,
                role: 'admin',
                museum_id: 1
            }
        };
        res = {
            status: sandbox.stub().returnsThis(),
            json: sandbox.stub()
        };
    });

    afterEach(() => {
        sandbox.restore();
    });

    it('should call service with correct parameters for admin', async () => {
        const result = { paintings: [], pagination: { totalItems: 0, totalPages: 0 } };
        sandbox.stub(paintingService, 'getDashboardPaintings').resolves(result);

        await paintingController.getDashboardPaintings(req, res);

        expect(paintingService.getDashboardPaintings.calledWith(
            2, 5, 'sunset', '12', req.user, 'realism'
        )).to.be.true;

        expect(res.status.calledWith(200)).to.be.true;
        expect(res.json.calledWith(result)).to.be.true;
    });

    it('should fallback to default values if query params are missing', async () => {
        req.query = {};
        const fallbackUser = { id: 5, role: 'curator', museum_id: 2 };
        req.user = undefined;
        req.id = fallbackUser.id;
        req.role = fallbackUser.role;
        req.museum_id = fallbackUser.museum_id;

        const result = { paintings: [], pagination: { totalItems: 0, totalPages: 0 } };
        sandbox.stub(paintingService, 'getDashboardPaintings').resolves(result);

        await paintingController.getDashboardPaintings(req, res);

        expect(paintingService.getDashboardPaintings.calledWith(
            1, 6, '', undefined,
            { id: 5, role: 'curator', museum_id: 2 },
            undefined
        )).to.be.true;

        expect(res.status.calledWith(200)).to.be.true;
        expect(res.json.calledWith(result)).to.be.true;
    });

    it('should return 500 if service throws error', async () => {
        const error = new Error('Unexpected failure');
        sandbox.stub(paintingService, 'getDashboardPaintings').rejects(error);

        await paintingController.getDashboardPaintings(req, res);

        expect(res.status.calledWith(500)).to.be.true;
        expect(res.json.calledWithMatch({
            success: false,
            message: 'Unexpected failure'
        })).to.be.true;
    });

    it('should correctly support missing artistId and style filters', async () => {
        delete req.query.artistId;
        delete req.query.style;

        const result = { paintings: ['a'], pagination: { totalItems: 1, totalPages: 1 } };
        sandbox.stub(paintingService, 'getDashboardPaintings').resolves(result);

        await paintingController.getDashboardPaintings(req, res);

        expect(paintingService.getDashboardPaintings.calledWith(
            2, 5, 'sunset', undefined, req.user, undefined
        )).to.be.true;

        expect(res.status.calledWith(200)).to.be.true;
        expect(res.json.calledWith(result)).to.be.true;
    });

    it('should handle numeric conversion and preserve input integrity', async () => {
        req.query.page = '3';
        req.query.limit = '8';

        const result = { paintings: ['mock'], pagination: { totalItems: 10, totalPages: 2 } };
        sandbox.stub(paintingService, 'getDashboardPaintings').resolves(result);

        await paintingController.getDashboardPaintings(req, res);

        expect(paintingService.getDashboardPaintings.calledWith(
            3, 8, 'sunset', '12', req.user, 'realism'
        )).to.be.true;
        expect(res.status.calledWith(200)).to.be.true;
    });
});