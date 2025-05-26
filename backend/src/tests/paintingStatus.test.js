import { expect } from 'chai';
import sinon from 'sinon';
import paintingStatusController from '../controllers/paintingStatusController.js';
import paintingStatusService from '../services/paintingStatusService.js';

describe('paintingStatusController.getStatusesByPaintingId', () => {
    let req, res, sandbox;

    beforeEach(() => {
        sandbox = sinon.createSandbox();

        req = {
            params: { paintingId: '55' },
            query: {
                page: '2',
                limit: '5',
                status: 'damaged'
            },
            user: {
                id: 101,
                role: 'curator',
                museum_id: 3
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

    it('should return 200 and statuses with total count', async () => {
        const mockResult = {
            rows: [
                { painting_status_id: 1, status: 'damaged' },
                { painting_status_id: 2, status: 'damaged' }
            ],
            count: 2
        };

        sandbox.stub(paintingStatusService, 'getStatusesByPaintingId').resolves(mockResult);

        await paintingStatusController.getStatusesByPaintingId(req, res);

        expect(paintingStatusService.getStatusesByPaintingId.calledOnce).to.be.true;
        expect(paintingStatusService.getStatusesByPaintingId.calledWithMatch({
            paintingId: '55',
            page: 2,
            limit: 5,
            status: 'damaged',
            user: req.user
        })).to.be.true;

        expect(res.status.calledWith(200)).to.be.true;
        expect(res.json.calledWithMatch({
            statuses: mockResult.rows,
            total: mockResult.count
        })).to.be.true;
    });

    it('should handle missing query parameters by applying defaults', async () => {
        req.query = {};
        const mockResult = { rows: [], count: 0 };

        sandbox.stub(paintingStatusService, 'getStatusesByPaintingId').resolves(mockResult);

        await paintingStatusController.getStatusesByPaintingId(req, res);

        expect(paintingStatusService.getStatusesByPaintingId.calledWithMatch({
            paintingId: '55',
            page: 1,
            limit: 10,
            status: undefined,
            user: req.user
        })).to.be.true;

        expect(res.status.calledWith(200)).to.be.true;
        expect(res.json.calledWithMatch({ statuses: [], total: 0 })).to.be.true;
    });

    it('should return 500 if service throws an unexpected error', async () => {
        const error = new Error('DB is down');
        sandbox.stub(paintingStatusService, 'getStatusesByPaintingId').rejects(error);

        await paintingStatusController.getStatusesByPaintingId(req, res);

        expect(res.status.calledWith(500)).to.be.true;
        expect(res.json.calledWithMatch({
            success: false,
            message: 'DB is down'
        })).to.be.true;
    });

    it('should respect custom error status codes from service layer', async () => {
        const customError = { status: 403, message: 'Access denied' };
        sandbox.stub(paintingStatusService, 'getStatusesByPaintingId').rejects(customError);

        await paintingStatusController.getStatusesByPaintingId(req, res);

        expect(res.status.calledWith(403)).to.be.true;
        expect(res.json.calledWithMatch({
            success: false,
            message: 'Access denied'
        })).to.be.true;
    });

    it('should return 500 with default message if getStatusesByPaintingId throws string', async () => {
        sandbox.stub(paintingStatusService, 'getStatusesByPaintingId').rejects("Unexpected");
    
        await paintingStatusController.getStatusesByPaintingId(req, res);
    
        expect(res.status.calledWith(500)).to.be.true;
        expect(res.json.calledWithMatch({
            success: false,
            message: 'Failed to fetch painting statuses'
        })).to.be.true;
    });
    

    it('should handle invalid paintingId gracefully (e.g., null)', async () => {
        req.params.paintingId = null;
        const error = new Error('Invalid painting ID');
        sandbox.stub(paintingStatusService, 'getStatusesByPaintingId').rejects(error);

        await paintingStatusController.getStatusesByPaintingId(req, res);

        expect(res.status.calledWith(500)).to.be.true;
        expect(res.json.calledWithMatch({ success: false, message: 'Invalid painting ID' })).to.be.true;
    });

    it('should return 500 if paintingId is invalid (e.g., undefined)', async () => {
        req.params.paintingId = undefined;

        const error = new Error('Invalid painting ID');
        sandbox.stub(paintingStatusService, 'getStatusesByPaintingId').rejects(error);

        await paintingStatusController.getStatusesByPaintingId(req, res);

        expect(res.status.calledWith(500)).to.be.true;
        expect(res.json.calledWithMatch({
            success: false,
            message: 'Invalid painting ID'
        })).to.be.true;
    });
});

describe('paintingStatusController.createStatusForPainting', () => {
    let req, res, sandbox;

    beforeEach(() => {
        sandbox = sinon.createSandbox();

        req = {
            params: { paintingId: '77' },
            body: {
                status: 'damaged',
                location: 'West Wing',
                is_damaged: true,
                in_exhibition: false,
                description: 'Cracked frame',
                damagedPic_url: '/uploads/old.jpg'
            },
            file: null,
            user: { id: 11, role: 'curator' }
        };

        res = {
            status: sandbox.stub().returnsThis(),
            json: sandbox.stub()
        };
    });

    afterEach(() => {
        sandbox.restore();
    });

    it('should create status with existing URL and return 201', async () => {
        const mockStatus = { painting_status_id: 456 };
        sandbox.stub(paintingStatusService, 'createStatusForPainting').resolves(mockStatus);

        await paintingStatusController.createStatusForPainting(req, res);

        expect(paintingStatusService.createStatusForPainting.calledWithMatch('77', {
            ...req.body,
            damagedPic_url: '/uploads/old.jpg'
        })).to.be.true;

        expect(res.status.calledWith(201)).to.be.true;
        expect(res.json.calledWithMatch({
            message: 'Status created',
            painting_status_id: 456
        })).to.be.true;
    });

    it('should override damagedPic_url with uploaded file', async () => {
        req.file = { filename: 'upload.png' };

        const mockStatus = { painting_status_id: 789 };
        sandbox.stub(paintingStatusService, 'createStatusForPainting').resolves(mockStatus);

        await paintingStatusController.createStatusForPainting(req, res);

        const passedData = paintingStatusService.createStatusForPainting.getCall(0).args[1];
        expect(passedData.damagedPic_url).to.equal('/uploads/upload.png');
        expect(res.status.calledWith(201)).to.be.true;
    });

    it('should return 422 if validation fails from service', async () => {
        const validationError = {
            status: 422,
            message: 'Validation failed',
            details: { location: 'Required field' }
        };

        sandbox.stub(paintingStatusService, 'createStatusForPainting').rejects(validationError);

        await paintingStatusController.createStatusForPainting(req, res);

        expect(res.status.calledWith(422)).to.be.true;
        expect(res.json.calledWithMatch({
            success: false,
            message: 'Validation failed',
            errors: { location: 'Required field' }
        })).to.be.true;
    });

    it('should return 400 on unexpected service errors (default fallback)', async () => {
        const error = new Error('DB write failure');
        sandbox.stub(paintingStatusService, 'createStatusForPainting').rejects(error);

        await paintingStatusController.createStatusForPainting(req, res);

        expect(res.status.calledWith(400)).to.be.true;
        expect(res.json.calledWithMatch({
            success: false,
            message: 'DB write failure'
        })).to.be.true;
    });

    it('should return custom error code if service throws it', async () => {
        const error = { status: 500, message: 'Unexpected logic error' };
        sandbox.stub(paintingStatusService, 'createStatusForPainting').rejects(error);

        await paintingStatusController.createStatusForPainting(req, res);

        expect(res.status.calledWith(500)).to.be.true;
        expect(res.json.calledWithMatch({
            success: false,
            message: 'Unexpected logic error'
        })).to.be.true;
    });

    it('should normalize is_damaged and in_exhibition from string values', async () => {
        req.body.is_damaged = 'true';
        req.body.in_exhibition = 'false';

        const mockStatus = { painting_status_id: 99 };
        sandbox.stub(paintingStatusService, 'createStatusForPainting').resolves(mockStatus);

        await paintingStatusController.createStatusForPainting(req, res);

        const passed = paintingStatusService.createStatusForPainting.getCall(0).args[1];
        expect(passed.is_damaged).to.equal('true');
        expect(passed.in_exhibition).to.equal('false');
        expect(res.status.calledWith(201)).to.be.true;
    });

    it('should return 422 if no damagedPic_url or file is provided', async () => {
        req.body.damagedPic_url = undefined;
        req.file = null;

        const error = {
            status: 422,
            message: 'Validation failed',
            details: { damagedPic_url: 'An image is required.' }
        };

        sandbox.stub(paintingStatusService, 'createStatusForPainting').rejects(error);

        await paintingStatusController.createStatusForPainting(req, res);

        expect(res.status.calledWith(422)).to.be.true;
        expect(res.json.calledWithMatch({
            success: false,
            message: 'Validation failed',
            errors: { damagedPic_url: 'An image is required.' }
        })).to.be.true;
    });

    it('should return 422 if required fields are missing (e.g., location)', async () => {
        req.body.location = '';

        const error = {
            status: 422,
            message: 'Validation failed',
            details: { location: 'Location is required.' }
        };

        sandbox.stub(paintingStatusService, 'createStatusForPainting').rejects(error);

        await paintingStatusController.createStatusForPainting(req, res);

        expect(res.status.calledWith(422)).to.be.true;
        expect(res.json.calledWithMatch({
            success: false,
            message: 'Validation failed',
            errors: { location: 'Location is required.' }
        })).to.be.true;
    });

    it('should return 404 if painting is not found', async () => {
        const error = { status: 404, message: 'Painting not found' };
        sandbox.stub(paintingStatusService, 'createStatusForPainting').rejects(error);

        await paintingStatusController.createStatusForPainting(req, res);

        expect(res.status.calledWith(404)).to.be.true;
        expect(res.json.calledWithMatch({
            success: false,
            message: 'Painting not found'
        })).to.be.true;
    });

    it('should prioritize uploaded file over body.damagedPic_url if both are provided', async () => {
        req.file = { filename: 'priority.jpg' };
        req.body.damagedPic_url = '/uploads/old.jpg';

        const mockStatus = { painting_status_id: 123 };
        sandbox.stub(paintingStatusService, 'createStatusForPainting').resolves(mockStatus);

        await paintingStatusController.createStatusForPainting(req, res);

        const passed = paintingStatusService.createStatusForPainting.getCall(0).args[1];
        expect(passed.damagedPic_url).to.equal('/uploads/priority.jpg');
        expect(res.status.calledWith(201)).to.be.true;
    });
    it('should return 422 even if err.details is missing', async () => {
        const error = { status: 422, message: 'Validation failed' }; // no `details`
        sandbox.stub(paintingStatusService, 'createStatusForPainting').rejects(error);

        await paintingStatusController.createStatusForPainting(req, res);

        expect(res.status.calledWith(422)).to.be.true;
        expect(res.json.calledWithMatch({
            success: false,
            message: 'Validation failed'
        })).to.be.true;
    });

    it('should handle 422 with missing or empty details gracefully', async () => {
        const error = { status: 422, message: 'Invalid', details: null }; // explicitly null
        sandbox.stub(paintingStatusService, 'createStatusForPainting').rejects(error);

        await paintingStatusController.createStatusForPainting(req, res);

        expect(res.status.calledWith(422)).to.be.true;
        expect(res.json.calledWithMatch({
            success: false,
            message: 'Invalid'
        })).to.be.true;
    });

    it('should return 422 with empty details object gracefully', async () => {
        const error = { status: 422, message: 'Validation failed', details: {} };
        sandbox.stub(paintingStatusService, 'createStatusForPainting').rejects(error);

        await paintingStatusController.createStatusForPainting(req, res);

        expect(res.status.calledWith(422)).to.be.true;
        expect(res.json.calledWithMatch({
            success: false,
            message: 'Validation failed',
            errors: {}
        })).to.be.true;
    });

    it('should handle file without filename safely', async () => {
        req.file = {}; // no filename
        const expected = '/uploads/undefined';

        const mockStatus = { painting_status_id: 301 };
        sandbox.stub(paintingStatusService, 'createStatusForPainting').resolves(mockStatus);

        await paintingStatusController.createStatusForPainting(req, res);

        const payload = paintingStatusService.createStatusForPainting.getCall(0).args[1];
        expect(payload.damagedPic_url).to.equal(expected);
        expect(res.status.calledWith(201)).to.be.true;
    });

    it('should handle 422 with non-object details gracefully', async () => {
        const error = { status: 422, message: 'Validation failed', details: 'not-an-object' };
        sandbox.stub(paintingStatusService, 'createStatusForPainting').rejects(error);

        await paintingStatusController.createStatusForPainting(req, res);

        expect(res.status.calledWith(422)).to.be.true;
        expect(res.json.calledWithMatch({
            success: false,
            message: 'Validation failed'
        })).to.be.true;
    });

    it('should return 400 if error has no status field', async () => {
        const error = new Error('Unknown failure');
        sandbox.stub(paintingStatusService, 'createStatusForPainting').rejects(error);

        await paintingStatusController.createStatusForPainting(req, res);

        expect(res.status.calledWith(400)).to.be.true;
        expect(res.json.calledWithMatch({
            success: false,
            message: 'Unknown failure'
        })).to.be.true;
    });

    it('should default damagedPic_url to null if file and bodyPic_url are missing', async () => {
        req.file = null;
        req.body.damagedPic_url = undefined;

        const mockStatus = { painting_status_id: 999 };
        sandbox.stub(paintingStatusService, 'createStatusForPainting').resolves(mockStatus);

        await paintingStatusController.createStatusForPainting(req, res);

        const payload = paintingStatusService.createStatusForPainting.getCall(0).args[1];
        expect(payload.damagedPic_url).to.equal(null);
        expect(res.status.calledWith(201)).to.be.true;
    });

    it('should return 422 if both file and body damagedPic_url are missing', async () => {
        req.body.damagedPic_url = undefined;
        req.file = undefined;

        const error = {
            status: 422,
            message: 'Validation failed',
            details: { damagedPic_url: 'An image is required.' }
        };

        sandbox.stub(paintingStatusService, 'createStatusForPainting').rejects(error);

        await paintingStatusController.createStatusForPainting(req, res);

        expect(res.status.calledWith(422)).to.be.true;
        expect(res.json.calledWithMatch({
            success: false,
            message: 'Validation failed',
            errors: { damagedPic_url: 'An image is required.' }
        })).to.be.true;
    });

    it('should handle non-object errors gracefully', async () => {
        req.params.paintingId = '1';
        req.body = {
          status: 'good',
          location: 'Room 2',
          description: 'Stable condition',
          is_damaged: false,
          in_exhibition: true
        };
        req.file = null;
      
        const stub = sandbox.stub(paintingStatusService, 'createStatusForPainting');
        stub.rejects(null); 
      
        await paintingStatusController.createStatusForPainting(req, res);
      
        expect(res.status.calledWith(400)).to.be.true;
        expect(res.json.calledWithMatch({
          success: false,
          message: 'Error'
        })).to.be.true;
      });

      it('should return 422 if err.status is 422 but err.details is missing', async () => {
        const error = { status: 422, message: 'Validation failed' }; 
        sandbox.stub(paintingStatusService, 'createStatusForPainting').rejects(error);
    
        await paintingStatusController.createStatusForPainting(req, res);
    
        expect(res.status.calledWith(422)).to.be.true;
        expect(res.json.calledWithMatch({
            success: false,
            message: 'Validation failed'
        })).to.be.true;
    });
    
    it('should return 422 if err.details is not an object', async () => {
        const error = { status: 422, message: 'Validation failed', details: 'not-an-object' };
        sandbox.stub(paintingStatusService, 'createStatusForPainting').rejects(error);
    
        await paintingStatusController.createStatusForPainting(req, res);
    
        expect(res.status.calledWith(422)).to.be.true;
        expect(res.json.calledWithMatch({
            success: false,
            message: 'Validation failed'
        })).to.be.true;
    });
    
    it('should return 500 if deleteStatus throws an error with no status', async () => {
        const error = new Error('Unexpected failure');
        sandbox.stub(paintingStatusService, 'deleteStatus').rejects(error);
    
        await paintingStatusController.deleteStatus(req, res);
    
        expect(res.status.calledWith(500)).to.be.true;
        expect(res.json.calledWithMatch({
            success: false,
            message: 'Unexpected failure'
        })).to.be.true;
    });
    
    it('should return 400 if createStatusForPainting throws plain string error', async () => {
        sandbox.stub(paintingStatusService, 'createStatusForPainting').rejects("Unexpected string error");
    
        await paintingStatusController.createStatusForPainting(req, res);
    
        expect(res.status.calledWith(400)).to.be.true;
        expect(res.json.calledWithMatch({
            success: false,
            message: 'Failed to create status'
        })).to.be.true;
    });

    it('should return 400 with default message if error is null', async () => {
        sandbox.stub(paintingStatusService, 'createStatusForPainting').rejects(null);
    
        await paintingStatusController.createStatusForPainting(req, res);
    
        expect(res.status.calledWith(400)).to.be.true;
        expect(res.json.calledWithMatch({
            success: false,
            message: 'Error'
        })).to.be.true;
    });    

    it('should return 422 if err.details is undefined', async () => {
        const error = { status: 422, message: 'Validation failed' };
        sandbox.stub(paintingStatusService, 'createStatusForPainting').rejects(error);
    
        await paintingStatusController.createStatusForPainting(req, res);
    
        expect(res.status.calledWith(422)).to.be.true;
        expect(res.json.calledWithMatch({
            success: false,
            message: 'Validation failed'
        })).to.be.true;
    });
});

describe('paintingStatusController.deleteStatus', () => {
    let req, res, sandbox;

    beforeEach(() => {
        sandbox = sinon.createSandbox();

        req = {
            params: { painting_status_id: '55' }
        };

        res = {
            status: sandbox.stub().returnsThis(),
            json: sandbox.stub()
        };
    });

    afterEach(() => {
        sandbox.restore();
    });

    it('should delete status and return 200 with confirmation message', async () => {
        sandbox.stub(paintingStatusService, 'deleteStatus').resolves('Status deleted successfully');

        await paintingStatusController.deleteStatus(req, res);

        expect(paintingStatusService.deleteStatus.calledOnceWith('55')).to.be.true;
        expect(res.status.calledWith(200)).to.be.true;
        expect(res.json.calledWithMatch({
            message: 'Status deleted successfully',
            deletedStatusId: '55'
        })).to.be.true;
    });

    it('should return 404 if status not found in service', async () => {
        const error = { status: 404, message: 'Status not found' };
        sandbox.stub(paintingStatusService, 'deleteStatus').rejects(error);

        await paintingStatusController.deleteStatus(req, res);

        expect(res.status.calledWith(404)).to.be.true;
        expect(res.json.calledWithMatch({
            success: false,
            message: 'Status not found'
        })).to.be.true;
    });

    it('should return 500 on unexpected error (e.g. DB failure)', async () => {
        const error = new Error('DB error');
        sandbox.stub(paintingStatusService, 'deleteStatus').rejects(error);

        await paintingStatusController.deleteStatus(req, res);

        expect(res.status.calledWith(500)).to.be.true;
        expect(res.json.calledWithMatch({
            success: false,
            message: 'DB error'
        })).to.be.true;
    });

    it('should handle custom status from service error', async () => {
        const error = { status: 400, message: 'Invalid input' };
        sandbox.stub(paintingStatusService, 'deleteStatus').rejects(error);

        await paintingStatusController.deleteStatus(req, res);

        expect(res.status.calledWith(400)).to.be.true;
        expect(res.json.calledWithMatch({
            success: false,
            message: 'Invalid input'
        })).to.be.true;
    });

    it('should return 500 if painting_status_id is null', async () => {
        req.params.painting_status_id = null;

        const error = new Error('Invalid ID');
        sandbox.stub(paintingStatusService, 'deleteStatus').rejects(error);

        await paintingStatusController.deleteStatus(req, res);

        expect(res.status.calledWith(500)).to.be.true;
        expect(res.json.calledWithMatch({
            success: false,
            message: 'Invalid ID'
        })).to.be.true;
    });

    it('should return 500 if deleteStatus throws plain Error (no status)', async () => {
        const error = new Error('Unknown failure');
        sandbox.stub(paintingStatusService, 'deleteStatus').rejects(error);

        await paintingStatusController.deleteStatus(req, res);

        expect(res.status.calledWith(500)).to.be.true;
        expect(res.json.calledWithMatch({
            success: false,
            message: 'Unknown failure'
        })).to.be.true;
    });

    it('should return 500 if painting_status_id is undefined', async () => {
        req.params = {};
        const error = new Error('Missing painting_status_id');
        sandbox.stub(paintingStatusService, 'deleteStatus').rejects(error);

        await paintingStatusController.deleteStatus(req, res);

        expect(res.status.calledWith(500)).to.be.true;
        expect(res.json.calledWithMatch({
            success: false,
            message: 'Missing painting_status_id'
        })).to.be.true;
    });

    it('should return 500 if deleteStatus throws null', async () => {
        sandbox.stub(paintingStatusService, 'deleteStatus').rejects(null);
    
        await paintingStatusController.deleteStatus(req, res);
    
        expect(res.status.calledWith(500)).to.be.true;
        expect(res.json.calledWithMatch({
            success: false,
            message: 'Error'
        })).to.be.true;
    });    

    it('should not crash if req.io is undefined in deleteStatus', async () => {
        req.io = undefined;
        sandbox.stub(paintingStatusService, 'deleteStatus').resolves('Status deleted successfully');

        await paintingStatusController.deleteStatus(req, res);

        expect(res.status.calledWith(200)).to.be.true;
    });

    it('should default to 500 if error has no status in deleteStatus', async () => {
        const error = { message: 'Missing status' }; // no status
        sandbox.stub(paintingStatusService, 'deleteStatus').rejects(error);

        await paintingStatusController.deleteStatus(req, res);

        expect(res.status.calledWith(500)).to.be.true;
    });
});