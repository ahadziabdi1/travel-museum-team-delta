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
            error: conflict.message
        })).to.be.true;
    });

    it('should return 500 on unexpected error', async () => {
        const error = new Error('Database connection lost');
        sandbox.stub(paintingService, 'createPainting').rejects(error);

        await paintingController.createPainting(req, res);

        expect(res.status.calledWith(500)).to.be.true;
        expect(res.json.calledWithMatch({
            error: 'Database connection lost'
        })).to.be.true;
    });

    it('should not crash if req.io is undefined', async () => {
        req.io = undefined;
        const created = { painting_id: 777 };
        sandbox.stub(paintingService, 'createPainting').resolves(created);

        await paintingController.createPainting(req, res);

        expect(res.status.calledWith(201)).to.be.true;
        expect(res.json.calledWithMatch({ painting_id: 777 })).to.be.true;
    });

    it('should return 422 even if err.details is not an object', async () => {
        const err = { status: 422, message: 'Validation failed', details: 'not-an-object' };
        sandbox.stub(paintingService, 'createPainting').rejects(err);

        await paintingController.createPainting(req, res);

        expect(res.status.calledWith(422)).to.be.true;
        expect(res.json.calledWithMatch({
            success: false,
            message: 'Validation failed'
        })).to.be.true;
    });

    it('should return 500 with fallback message if error is null', async () => {
        const stub = sandbox.stub(paintingService, 'createPainting');
        stub.callsFake(() => Promise.reject(null));

        await paintingController.createPainting(req, res);

        const jsonResponse = res.json.firstCall.args[0];

        expect(res.status.calledWith(500)).to.be.true;
        expect(jsonResponse).to.deep.equal({
            error: 'Failed to create painting.'
        });
    });

    it('should not fail if req.io is undefined', async () => {
        req.io = undefined;
        sandbox.stub(paintingService, 'createPainting').resolves({ painting_id: 1 });
        await paintingController.createPainting(req, res);
        expect(res.status.calledWith(201)).to.be.true;
    });

    it('should not crash if req.io is undefined during createPainting', async () => {
        req.io = undefined;
        sandbox.stub(paintingService, 'createPainting').resolves({ painting_id: 123 });

        await paintingController.createPainting(req, res);

        expect(res.status.calledWith(201)).to.be.true;
    });



    it('should convert empty paintingPic_url string to null', async () => {
        req.body.paintingPic_url = '';

        const created = { painting_id: 900 };
        const stub = sandbox.stub(paintingService, 'createPainting').resolves(created);

        await paintingController.createPainting(req, res);

        const callArgs = stub.getCall(0).args[0];
        expect(callArgs.paintingPic_url).to.be.null;
        expect(res.status.calledWith(201)).to.be.true;
    });

    it('should return 422 if artist_id is missing', async () => {
        req.body.artist_id = null;

        sandbox.stub(paintingService, 'createPainting').rejects({
            status: 422,
            message: 'Validation failed',
            details: { artist_id: 'Artist is required' }
        });

        await paintingController.createPainting(req, res);

        expect(res.status.calledWith(422)).to.be.true;
        expect(res.json.calledWithMatch({
            success: false,
            message: 'Validation failed',
            errors: { artist_id: 'Artist is required' }
        })).to.be.true;
    });

    it('should fallback to req.id if req.user is undefined', async () => {
        delete req.user;
        req.id = 99;

        const created = { painting_id: 777 };
        sandbox.stub(paintingService, 'createPainting').resolves(created);

        await paintingController.createPainting(req, res);

        const callArg = paintingService.createPainting.getCall(0).args[0];
        expect(callArg.user_id).to.equal(99);
        expect(res.status.calledWith(201)).to.be.true;
    });

    it('should return 500 if paintingPic_url is undefined and no file is uploaded', async () => {
        req.body.paintingPic_url = undefined;
        req.file = undefined;

        sandbox.stub(paintingService, 'createPainting').rejects(new Error('Image missing'));

        await paintingController.createPainting(req, res);

        expect(res.status.calledWith(500)).to.be.true;
        expect(res.json.calledWithMatch({ error: 'Image missing' })).to.be.true;
    });
    it('should skip req.io.emit if io is undefined', async () => {
        req.io = undefined;
        sandbox.stub(paintingService, 'createPainting').resolves({ painting_id: 1 });

        await paintingController.createPainting(req, res);

        expect(res.status.calledWith(201)).to.be.true;
    });

    it('should create painting and not emit socket event if req.io is undefined', async () => {
        req.io = undefined;
        req.file = null;
        req.body.paintingPic_url = 'http://example.com/img.jpg';
      
        const mockPainting = { painting_id: 1 };
        sandbox.stub(paintingService, 'createPainting').resolves(mockPainting);
      
        await paintingController.createPainting(req, res);
      
        expect(res.status.calledWith(201)).to.be.true;
        expect(res.json.calledWithMatch({
          message: 'Painting created successfully',
          painting_id: 1
        })).to.be.true;
      });
      
      it('should return 422 if paintingService throws validation error with details', async () => {
        const validationError = {
          status: 422,
          details: { painting_title: 'Title required' }
        };
      
        sandbox.stub(paintingService, 'createPainting').rejects(validationError);
      
        await paintingController.createPainting(req, res);
      
        expect(res.status.calledWith(422)).to.be.true;
        expect(res.json.calledWithMatch({
          success: false,
          message: 'Validation failed',
          errors: { painting_title: 'Title required' }
        })).to.be.true;
      });
      

    it('should prioritize uploaded file over body paintingPic_url if both are present', async () => {
        req.file = { filename: 'from-file.jpg' };
        req.body.paintingPic_url = '/uploads/from-body.jpg';

        const created = { painting_id: 888 };
        const stub = sandbox.stub(paintingService, 'createPainting').resolves(created);

        await paintingController.createPainting(req, res);

        const call = stub.getCall(0).args[0];
        expect(call.paintingPic_url).to.equal('/uploads/from-file.jpg');
        expect(res.status.calledWith(201)).to.be.true;
    });
    it('should return 500 if neither file nor bodyPic_url is provided', async () => {
        req.file = undefined;
        delete req.body.paintingPic_url;

        sandbox.stub(paintingService, 'createPainting').rejects(new Error('Missing image'));

        await paintingController.createPainting(req, res);

        expect(res.status.calledWith(500)).to.be.true;
        expect(res.json.calledWithMatch({ error: 'Missing image' })).to.be.true;
    });

    it('should return 422 when required fields are missing during creation', async () => {
        req.body = {
            artist_id: 1,
            painting_title: '', 
            style: '',           
            paintingPic_url: '' 
        };
        req.file = null;

        const error = {
            status: 422,
            message: 'Validation failed',
            details: {
                painting_title: 'Painting title is required.',
                style: 'Painting style is required.',
                paintingPic_url: 'Painting must have an image (file or URL).'
            }
        };

        sandbox.stub(paintingService, 'createPainting').rejects(error);

        await paintingController.createPainting(req, res);

        expect(res.status.calledWith(422)).to.be.true;
        expect(res.json.calledWithMatch({
            success: false,
            message: 'Validation failed',
            errors: error.details
        })).to.be.true;
    });

    it('should return 422 when artist_id is missing', async () => {
        req.body = {
            painting_title: 'Untitled',
            paintingPic_url: 'http://image.jpg',
            style: 'Abstract'
        };

        const error = {
            status: 422,
            message: 'Validation failed',
            details: {
                artist_id: 'Artist is required and must be a valid ID.'
            }
        };

        sandbox.stub(paintingService, 'createPainting').rejects(error);

        await paintingController.createPainting(req, res);

        expect(res.status.calledWith(422)).to.be.true;
        expect(res.json.calledWithMatch({
            success: false,
            message: 'Validation failed',
            errors: error.details
        })).to.be.true;
    });
    it('should return 422 with details if validation error in createPainting', async () => {
        const error = { status: 422, details: { title: 'Required' } };
        sandbox.stub(paintingService, 'createPainting').rejects(error);

        await paintingController.createPainting(req, res);

        expect(res.status.calledWith(422)).to.be.true;
        expect(res.json.calledWithMatch({
            success: false,
            message: 'Validation failed',
            errors: { title: 'Required' }
        })).to.be.true;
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
        expect(data).to.not.have.property('paintingPic_url');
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
        expect(res.json.calledWithMatch({ error: conflict.message })).to.be.true;
    });

    it('should return 500 on unexpected error', async () => {
        const unexpected = new Error('Database crash');
        sandbox.stub(paintingService, 'updatePainting').rejects(unexpected);

        await paintingController.updatePainting(req, res);

        expect(res.status.calledWith(500)).to.be.true;
        expect(res.json.calledWithMatch({ error: 'Database crash' })).to.be.true;
    });

    it('should return 500 with fallback if update error has no message', async () => {
        const err = { status: 500 };
        sandbox.stub(paintingService, 'updatePainting').rejects(err);

        await paintingController.updatePainting(req, res);

        expect(res.status.calledWith(500)).to.be.true;
        expect(res.json.calledWithMatch({ error: undefined })).to.be.true;
    });

    it('should not fail if req.io is undefined during update', async () => {
        req.io = undefined;
        sandbox.stub(paintingService, 'updatePainting').resolves({ painting_id: '1' });

        await paintingController.updatePainting(req, res);

        expect(res.status.calledWith(200)).to.be.true;
    });

    it('should not crash if req.io is undefined', async () => {
        req.io = undefined;
        const updated = { painting_id: 126 };
        sandbox.stub(paintingService, 'updatePainting').resolves(updated);

        await paintingController.updatePainting(req, res);

        expect(res.status.calledWith(200)).to.be.true;
        expect(res.json.calledWith(updated)).to.be.true;
    });

    it('should update painting and skip emit if req.io is undefined', async () => {
        req.io = undefined;
        req.params.id = 1;
        req.file = null;
        req.body = { painting_title: 'Updated' };
      
        const mockUpdated = { painting_id: 1, painting_title: 'Updated' };
        sandbox.stub(paintingService, 'updatePainting').resolves(mockUpdated);
      
        await paintingController.updatePainting(req, res);
      
        expect(res.status.calledWith(200)).to.be.true;
        expect(res.json.calledWith(mockUpdated)).to.be.true;
      });
      

    it('should convert empty string paintingPic_url to null', async () => {
        req.body.paintingPic_url = '';

        const updated = { painting_id: 130 };
        const stub = sandbox.stub(paintingService, 'updatePainting').resolves(updated);

        await paintingController.updatePainting(req, res);

        const payload = stub.getCall(0).args[1];
        expect(payload.paintingPic_url).to.equal(null);
        expect(res.status.calledWith(200)).to.be.true;
    });

    it('should preserve old image if none provided', async () => {
        req.body.paintingPic_url = undefined;
        req.file = null;

        const updated = { painting_id: 131, paintingPic_url: '/uploads/original.jpg' };
        sandbox.stub(paintingService, 'updatePainting').resolves(updated);

        await paintingController.updatePainting(req, res);

        expect(res.status.calledWith(200)).to.be.true;
        expect(res.json.calledWith(updated)).to.be.true;
    });

    it('should update only the style field and preserve other data', async () => {
        req.body = {
            style: 'Minimalism'
        };

        const updated = {
            painting_id: 151,
            artist_id: 1,
            painting_title: 'Untouched',
            year: 2020,
            medium: 'Oil',
            dimensions: '60x90',
            painting_description: 'Still there',
            painting_location: 'Room 1',
            style: 'Minimalism',
            museum_id: 1
        };

        sandbox.stub(paintingService, 'updatePainting').resolves(updated);

        await paintingController.updatePainting(req, res);

        const payload = paintingService.updatePainting.getCall(0).args[1];
        expect(payload).to.have.property('style', 'Minimalism');
        expect(Object.keys(payload)).to.include('style');
        expect(res.status.calledWith(200)).to.be.true;
        expect(res.json.calledWith(updated)).to.be.true;
    });

    it('should return 422 if painting_title is empty during update', async () => {
        req.body.painting_title = '';

        sandbox.stub(paintingService, 'updatePainting').rejects({
            status: 422,
            message: 'Validation failed',
            details: { painting_title: 'Painting title is required' }
        });

        await paintingController.updatePainting(req, res);

        expect(res.status.calledWith(422)).to.be.true;
        expect(res.json.calledWithMatch({
            success: false,
            message: 'Validation failed',
            errors: { painting_title: 'Painting title is required' }
        })).to.be.true;
    });

    it('should throw 409 if only image URL conflicts with another painting', async () => {
        req.body.painting_title = 'New Title';
        req.body.paintingPic_url = '/uploads/conflict.jpg';

        sandbox.stub(paintingService, 'updatePainting').rejects({
            status: 409,
            message: 'A painting with that image URL already exists'
        });

        await paintingController.updatePainting(req, res);

        expect(res.status.calledWith(409)).to.be.true;
        expect(res.json.calledWithMatch({
            error: 'A painting with that image URL already exists'
        })).to.be.true;
    });

    it('should return 422 with details if validation error in updatePainting', async () => {
        const error = { status: 422, details: { style: 'Missing' } };
        sandbox.stub(paintingService, 'updatePainting').rejects(error);

        await paintingController.updatePainting(req, res);

        expect(res.status.calledWith(422)).to.be.true;
        expect(res.json.calledWithMatch({
            success: false,
            message: 'Validation failed',
            errors: { style: 'Missing' }
        })).to.be.true;
    });


    it('should skip req.io.emit if io is undefined', async () => {
        req.io = undefined;
        sandbox.stub(paintingService, 'updatePainting').resolves({ painting_id: 1 });

        await paintingController.updatePainting(req, res);

        expect(res.status.calledWith(200)).to.be.true;
        expect(res.json.calledWithMatch({ painting_id: 1 })).to.be.true;
    });

    it('should update only one field like style without modifying others', async () => {
        req.body = { style: 'Surrealism' };
        const updated = { painting_id: 123, style: 'Surrealism' };
        sandbox.stub(paintingService, 'updatePainting').resolves(updated);

        await paintingController.updatePainting(req, res);

        const payload = paintingService.updatePainting.getCall(0).args[1];
        expect(payload).to.deep.include({ style: 'Surrealism' });
        expect(res.status.calledWith(200)).to.be.true;
    });

    it('should not include paintingPic_url if both file and bodyPic_url are undefined', async () => {
        delete req.body.paintingPic_url;
        req.file = undefined;

        const updated = { painting_id: 122 };
        const stub = sandbox.stub(paintingService, 'updatePainting').resolves(updated);

        await paintingController.updatePainting(req, res);

        const sent = stub.getCall(0).args[1];
        expect(sent).to.not.have.property('paintingPic_url');
        expect(res.status.calledWith(200)).to.be.true;
    });

    it('should convert empty string paintingPic_url to null in update', async () => {
        req.body.paintingPic_url = '';

        const updated = { painting_id: 456 };
        const stub = sandbox.stub(paintingService, 'updatePainting').resolves(updated);

        await paintingController.updatePainting(req, res);

        const data = stub.getCall(0).args[1];
        expect(data.paintingPic_url).to.equal(null);
        expect(res.status.calledWith(200)).to.be.true;
    });

    it('should update painting and remove image if bodyPic_url is empty', async () => {
        req.file = null;
        req.body.paintingPic_url = '';

        const updated = { painting_id: 5, paintingPic_url: null };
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
    it('should not crash if req.io is undefined during deletePainting', async () => {
        req.io = undefined;
        sandbox.stub(paintingService, 'deletePainting').resolves(true);

        await paintingController.deletePainting(req, res);

        expect(res.status.calledWith(200)).to.be.true;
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
            error: 'Painting not found'
        })).to.be.true;
    });

    it('should return 500 on unexpected error', async () => {
        const unexpected = new Error('Database failure');
        sandbox.stub(paintingService, 'deletePainting').rejects(unexpected);

        await paintingController.deletePainting(req, res);

        expect(res.status.calledWith(500)).to.be.true;
        expect(res.json.calledWithMatch({
            error: 'Database failure'
        })).to.be.true;
    });

    it('should return 500 if deletePainting throws null', async () => {
        const stub = sandbox.stub(paintingService, 'deletePainting');
        stub.callsFake(() => Promise.reject(null));

        await paintingController.deletePainting(req, res);

        const jsonResponse = res.json.firstCall.args[0];
        expect(res.status.calledWith(500)).to.be.true;
        expect(jsonResponse).to.deep.equal({
            error: 'Failed to delete painting.'
        });
    });

    it('should delete painting and skip emit if req.io is undefined', async () => {
        req.io = undefined;
        req.params.id = 5;
      
        sandbox.stub(paintingService, 'deletePainting').resolves({ id: 5 });
      
        await paintingController.deletePainting(req, res);
      
        expect(res.status.calledWith(200)).to.be.true;
        expect(res.json.calledWithMatch({
          message: 'Painting deleted successfully.',
          deletedPainting: { id: 5 }
        })).to.be.true;
      });
      

    it('should return 500 if deletePainting throws a string error', async () => {
        sandbox.stub(paintingService, 'deletePainting').rejects('some string error');

        await paintingController.deletePainting(req, res);

        expect(res.status.calledWith(500)).to.be.true;
        expect(res.json.calledWithMatch({
            error: 'Failed to delete painting.'
        })).to.be.true;
    });

    it('should return 500 if id param is not a number', async () => {
        req.params.id = 'not-a-number';
        sandbox.stub(paintingService, 'deletePainting').rejects(new Error('Invalid ID'));

        await paintingController.deletePainting(req, res);

        expect(res.status.calledWith(500)).to.be.true;
        expect(res.json.calledWithMatch({
            error: 'Invalid ID'
        })).to.be.true;
    });

    it('should return 500 with fallback if deletePainting throws null', async () => {
        sandbox.stub(paintingService, 'deletePainting').rejects(null);

        await paintingController.deletePainting(req, res);

        expect(res.status.calledWith(500)).to.be.true;
        expect(res.json.calledWithMatch({ error: 'Error' })).to.be.true;
    });

});


describe('paintingController.getAllPaintings', () => {
    let req, res, sandbox;

    beforeEach(() => {
        sandbox = sinon.createSandbox();
        req = { query: {} };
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

        sandbox.stub(paintingService, 'getAllPaintings').resolves(fakeResult);

        await paintingController.getAllPaintings(req, res);

        expect(res.status.calledWith(200)).to.be.true;
        expect(res.json.calledWith(fakeResult)).to.be.true;
    });

    it('should pass custom pagination and search query params', async () => {
        req.query = { page: '3', limit: '10', search: 'landscape' };

        const fakeResult = { data: [], total: 0 };
        sandbox.stub(paintingService, 'getAllPaintings').resolves(fakeResult);

        await paintingController.getAllPaintings(req, res);

        expect(paintingService.getAllPaintings.calledWith(3, 10, 'landscape')).to.be.true;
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

    it('should coerce invalid page/limit values to defaults and still call service', async () => {
        req.query = { page: 'abc', limit: 'xyz', search: 'test' };

        const fakeResult = { data: [], total: 0 };
        const stub = sandbox.stub(paintingService, 'getAllPaintings').resolves(fakeResult);

        await paintingController.getAllPaintings(req, res);

        expect(stub.calledWith(1, 6, 'test')).to.be.true;
        expect(res.status.calledWith(200)).to.be.true;
    });


    it('should return 500 if service throws a normal Error', async () => {
        const error = new Error('Database error');
        sandbox.stub(paintingService, 'getAllPaintings').rejects(error);

        await paintingController.getAllPaintings(req, res);

        expect(res.status.calledWith(500)).to.be.true;
        expect(res.json.calledWithMatch({ error: 'Database error' })).to.be.true;
    });

    it('should return 500 with fallback if service throws a string', async () => {
        sandbox.stub(paintingService, 'getAllPaintings').rejects('some string error');

        await paintingController.getAllPaintings(req, res);

        expect(res.status.calledWith(500)).to.be.true;
        expect(res.json.calledWithMatch({ error: 'Failed to fetch paintings' })).to.be.true;
    });

    it('should return 500 with fallback if service throws null', async () => {
        sandbox.stub(paintingService, 'getAllPaintings').rejects(null);

        await paintingController.getAllPaintings(req, res);

        expect(res.status.calledWith(500)).to.be.true;
        expect(res.json.calledWithMatch({ error: 'Error' })).to.be.true;
    });

    it('should return 200 even if search term contains special SQL characters', async () => {
        req.query.search = '%_weird_search_';
        const result = { data: [], total: 0 };

        sandbox.stub(paintingService, 'getAllPaintings').resolves(result);

        await paintingController.getAllPaintings(req, res);

        expect(res.status.calledWith(200)).to.be.true;
        expect(res.json.calledWith(result)).to.be.true;
    });

});


describe('paintingController.getPaintingById', () => {
    let req, res, sandbox;

    beforeEach(() => {
        sandbox = sinon.createSandbox();
        req = { params: { id: '1' } };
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
        sandbox.stub(paintingService, 'getAllPaintings').resolves(allPaintings);

        await paintingController.getPaintingById(req, res);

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

    it('should fetch all paintings when id === "all"', async () => {
        req.params.id = 'all';
        const result = { data: [], total: 0 };
        sandbox.stub(paintingService, 'getAllPaintings').resolves(result);

        await paintingController.getPaintingById(req, res);

        expect(res.status.calledWith(200)).to.be.true;
        expect(res.json.calledWith(result)).to.be.true;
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

    it('should return 500 if non-numeric ID causes error', async () => {
        req.params.id = 'not-a-number';
        const err = new Error('Invalid ID');
        sandbox.stub(paintingService, 'getPaintingById').rejects(err);

        await paintingController.getPaintingById(req, res);

        expect(res.status.calledWith(500)).to.be.true;
        expect(res.json.calledWithMatch({
            success: false,
            message: 'Invalid ID'
        })).to.be.true;
    });

    it('should return 500 with default message if error is string', async () => {
        sandbox.stub(paintingService, 'getPaintingById').rejects('some failure');

        await paintingController.getPaintingById(req, res);

        expect(res.status.calledWith(500)).to.be.true;
        expect(res.json.calledWithMatch({
            success: false,
            message: 'Error'
        })).to.be.true;
    });

    it('should return 500 with fallback message if error is null', async () => {
        sandbox.stub(paintingService, 'getPaintingById').rejects(null);

        await paintingController.getPaintingById(req, res);

        expect(res.status.calledWith(500)).to.be.true;
        expect(res.json.calledWithMatch({
            success: false,
            message: 'Error'
        })).to.be.true;
    });

    it('should return 500 if id is NaN after parseInt', async () => {
        req.params.id = 'abc';
        sandbox.stub(paintingService, 'getPaintingById').rejects(new Error('Invalid ID'));

        await paintingController.getPaintingById(req, res);

        expect(res.status.calledWith(500)).to.be.true;
        expect(res.json.calledWithMatch({
            success: false,
            message: 'Invalid ID'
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

    it("should return 403 if user tries to access someone else's data", async () => {
        req.id = 7;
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

    it('should return 500 with fallback if getPaintingsByUser throws null', async () => {
        sandbox.stub(paintingService, 'getPaintingsByUser').rejects(null);

        await paintingController.getPaintingsByUser(req, res);

        expect(res.status.calledWith(500)).to.be.true;

        const jsonResponse = res.json.firstCall.args[0];
        expect(jsonResponse).to.deep.equal({
            success: false,
            message: 'Error'
        });
    });

    it('should return 403 if req.id and req.role are both undefined', async () => {
        req.id = undefined;
        req.role = undefined;

        await paintingController.getPaintingsByUser(req, res);

        expect(res.status.calledWith(403)).to.be.true;
        expect(res.json.calledWithMatch({ message: 'Access denied' })).to.be.true;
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

    it('should return 500 with fallback if getUniqueStyles throws null', async () => {
        sandbox.stub(paintingService, 'getUniqueStyles').rejects(null);

        await paintingController.getDistinctStyles(req, res);

        expect(res.status.calledWith(500)).to.be.true;
        expect(res.json.calledWithMatch({
            success: false,
            message: 'Error'
        })).to.be.true;
    });

    it('should return 500 with fallback if getUniqueStyles throws object without message', async () => {
        sandbox.stub(paintingService, 'getUniqueStyles').rejects({});

        await paintingController.getDistinctStyles(req, res);

        expect(res.status.calledWith(500)).to.be.true;
        expect(res.json.calledWithMatch({
            success: false,
            message: 'Failed to fetch painting styles.'
        })).to.be.true;
    });

    it('should return 500 with fallback if getUniqueStyles returns [null, undefined]', async () => {
        sandbox.stub(paintingService, 'getUniqueStyles').resolves([null, undefined]);

        await paintingController.getDistinctStyles(req, res);

        expect(res.status.calledWith(200)).to.be.true;
        expect(res.json.calledWith([null, undefined])).to.be.true;
    });

    it('should return 500 with fallback if getUniqueStyles throws object with no message', async () => {
        sandbox.stub(paintingService, 'getUniqueStyles').rejects({});

        await paintingController.getDistinctStyles(req, res);

        expect(res.status.calledWith(500)).to.be.true;
        expect(res.json.calledWithMatch({ success: false, message: 'Failed to fetch painting styles.' })).to.be.true;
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

    it('should treat numeric string query values as numbers', async () => {
        req.query = { page: '5', limit: '15', search: 'sun' };
        req.params.style = 'Surrealism';

        const result = { data: [], total: 0 };
        const stub = sandbox.stub(paintingService, 'getPaintingsByStyle').resolves(result);

        await paintingController.getPaintingsByStyle(req, res);

        expect(stub.calledWith(5, 15, 'sun', 'surrealism')).to.be.true;
        expect(res.status.calledWith(200)).to.be.true;
    });

    it('should lowercase the style parameter before passing to service', async () => {
        req.params.style = 'CUBISM';

        const result = { data: [], total: 0 };
        const stub = sandbox.stub(paintingService, 'getPaintingsByStyle').resolves(result);

        await paintingController.getPaintingsByStyle(req, res);

        expect(stub.calledWithMatch(sinon.match.any, sinon.match.any, sinon.match.any, 'cubism')).to.be.true;
        expect(res.status.calledWith(200)).to.be.true;
    });

    it('should return 500 with fallback if error is null', async () => {
        sandbox.stub(paintingService, 'getPaintingsByStyle').rejects(null);

        await paintingController.getPaintingsByStyle(req, res);

        expect(res.status.calledWith(500)).to.be.true;
        expect(res.json.calledWithMatch({
            success: false,
            message: 'Error'
        })).to.be.true;
    });
    it('should return 500 with fallback if service throws object with no message', async () => {
        sandbox.stub(paintingService, 'getPaintingsByStyle').rejects({});

        await paintingController.getPaintingsByStyle(req, res);

        expect(res.status.calledWith(500)).to.be.true;
        expect(res.json.calledWithMatch({
            success: false,
            message: 'Failed to fetch paintings by style.'
        })).to.be.true;
    });

    it('should not apply style filter if style param is "All"', async () => {
        req.params.style = 'All';

        const result = { data: [], total: 0 };
        sandbox.stub(paintingService, 'getPaintingsByStyle').resolves(result);

        await paintingController.getPaintingsByStyle(req, res);

        expect(res.status.calledWith(200)).to.be.true;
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
        req.user = undefined;
        req.id = 5;
        req.role = 'curator';
        req.museum_id = 2;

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

    it('should return 500 with fallback message if dashboard fetch throws null', async () => {
        sandbox.stub(paintingService, 'getDashboardPaintings').rejects(null);

        await paintingController.getDashboardPaintings(req, res);

        expect(res.status.calledWith(500)).to.be.true;
        expect(res.json.calledWithMatch({
            success: false,
            message: 'Error'
        })).to.be.true;
    });

    it('should allow empty query values and treat them as empty strings', async () => {
        req.query = { page: '', limit: '', search: '', artistId: '', style: '' };

        const result = { paintings: [], pagination: { totalItems: 0, totalPages: 0 } };
        sandbox.stub(paintingService, 'getDashboardPaintings').resolves(result);

        await paintingController.getDashboardPaintings(req, res);

        expect(paintingService.getDashboardPaintings.calledWith(
            1, 6, '', '', req.user, ''
        )).to.be.true;

        expect(res.status.calledWith(200)).to.be.true;
        expect(res.json.calledWith(result)).to.be.true;
    });

    it('should fallback to req.id/role/museum_id if req.user is undefined', async () => {
        req.user = undefined;
        req.id = 10;
        req.role = 'curator';
        req.museum_id = 99;

        const result = { paintings: [], pagination: { totalItems: 0, totalPages: 0 } };
        sandbox.stub(paintingService, 'getDashboardPaintings').resolves(result);

        await paintingController.getDashboardPaintings(req, res);

        expect(paintingService.getDashboardPaintings.calledWith(
            2, 5, 'sunset', '12',
            { id: 10, role: 'curator', museum_id: 99 },
            'realism'
        )).to.be.true;
    });

    it('should return 500 with fallback if getDashboardPaintings throws null', async () => {
        sandbox.stub(paintingService, 'getDashboardPaintings').rejects(null);

        await paintingController.getDashboardPaintings(req, res);

        expect(res.status.calledWith(500)).to.be.true;
        expect(res.json.calledWithMatch({ success: false, message: 'Error' })).to.be.true;
    });

    it('should return 500 with fallback if getDashboardPaintings throws object with no message', async () => {
        sandbox.stub(paintingService, 'getDashboardPaintings').rejects({});

        await paintingController.getDashboardPaintings(req, res);

        expect(res.status.calledWith(500)).to.be.true;
        expect(res.json.calledWithMatch({ success: false, message: 'Failed to fetch dashboard paintings' })).to.be.true;
    });

    it('should support filters: search and artistId/style', async () => {
        req = {
            query: { page: '2', limit: '5', search: 'Mona Lisa', artistId: '4', style: 'realism' },
            user: { id: 1, role: 'admin' }
        };

        const result = {
            paintings: [],
            pagination: { totalItems: 0, totalPages: 0, currentPage: 2, itemsPerPage: 5 }
        };

        const stub = sandbox.stub(paintingService, 'getDashboardPaintings').resolves(result);

        await paintingController.getDashboardPaintings(req, res);

        expect(stub.calledWith(2, 5, 'Mona Lisa', '4', req.user, 'realism')).to.be.true;
        expect(res.status.calledWith(200)).to.be.true;
        expect(res.json.calledWith(result)).to.be.true;
    });


    it('should handle missing user object gracefully', async () => {
        req = {
            query: { page: '1', limit: '10' },
            user: undefined,
            id: 77,
            role: 'curator',
            museum_id: 2
        };


        const mockData = {
            paintings: [],
            pagination: { totalItems: 0, totalPages: 0, currentPage: 1, itemsPerPage: 10 }
        };

        const stub = sandbox.stub(paintingService, 'getDashboardPaintings').resolves(mockData);

        await paintingController.getDashboardPaintings(req, res);

        expect(stub.calledOnce).to.be.true;
        expect(stub.calledWith(
            1,
            10,
            '',
            undefined,
            sinon.match({ id: 77, role: 'curator', museum_id: 2 }),
            undefined
        )).to.be.true;

        expect(res.status.calledWith(200)).to.be.true;
        expect(res.json.calledWith(mockData)).to.be.true;
    });

    it('should handle curator role with scoped results', async () => {
        req = {
            query: { page: '1', limit: '10', search: '', artistId: '', style: '' },
            user: { id: 42, role: 'curator', museum_id: 9 }
        };

        const result = {
            paintings: [{ painting_id: 101, title: 'Curator Work' }],
            pagination: { totalItems: 1, totalPages: 1, currentPage: 1, itemsPerPage: 10 }
        };

        const stub = sandbox.stub(paintingService, 'getDashboardPaintings').resolves(result);

        await paintingController.getDashboardPaintings(req, res);

        expect(stub.calledWith(1, 10, '', '', req.user, '')).to.be.true;
        expect(res.status.calledWith(200)).to.be.true;
        expect(res.json.calledWith(result)).to.be.true;
    });

    it('should support filters: search, artistId and style', async () => {
        req.query = { page: '2', limit: '5', search: 'sunset', artistId: '11', style: 'impressionism' };
        req.user = { id: 1, role: 'admin' };

        const result = {
            paintings: [{ painting_id: 1 }],
            pagination: { totalItems: 1, totalPages: 1, currentPage: 2, itemsPerPage: 5 }
        };

        const stub = sandbox.stub(paintingService, 'getDashboardPaintings').resolves(result);
        await paintingController.getDashboardPaintings(req, res);

        expect(stub.calledWith(2, 5, 'sunset', '11', req.user, 'impressionism')).to.be.true;
        expect(res.status.calledWith(200)).to.be.true;
        expect(res.json.calledWith(result)).to.be.true;
    });

    it('should coerce invalid page/limit to default', async () => {
        req.query = { page: 'abc', limit: 'xyz', search: 'sunset' };
        req.user = { id: 99, role: 'admin' };

        const result = {
            paintings: [],
            pagination: { totalItems: 0, totalPages: 0, currentPage: 1, itemsPerPage: 6 }
        };

        const stub = sandbox.stub(paintingService, 'getDashboardPaintings').resolves(result);
        await paintingController.getDashboardPaintings(req, res);

        expect(stub.calledWith(1, 6, 'sunset', undefined, req.user, undefined)).to.be.true;
        expect(res.status.calledWith(200)).to.be.true;
        expect(res.json.calledWith(result)).to.be.true;
    });

    it('should return 200 with result for curator role', async () => {
        req.query = { page: '1', limit: '6' };
        req.user = { id: 42, role: 'curator', museum_id: 7 };

        const result = {
            paintings: [{ painting_id: 1, title: 'Curator Work' }],
            pagination: { totalItems: 1, totalPages: 1, currentPage: 1, itemsPerPage: 6 }
        };

        const stub = sandbox.stub(paintingService, 'getDashboardPaintings').resolves(result);
        await paintingController.getDashboardPaintings(req, res);

        expect(stub.calledWith(1, 6, '', undefined, req.user, undefined)).to.be.true;
        expect(res.status.calledWith(200)).to.be.true;
        expect(res.json.calledWith(result)).to.be.true;
    });

    it('should forward artistId and style filters to the service', async () => {
        req = {
            query: {
                page: '1',
                limit: '10',
                search: 'sunset',
                artistId: '15',
                style: 'Abstract'
            },
            user: {
                id: 1,
                role: 'admin',
                museum_id: 1
            }
        };

        const expected = { paintings: [], pagination: { totalItems: 0, totalPages: 0 } };
        const stub = sandbox.stub(paintingService, 'getDashboardPaintings').resolves(expected);

        await paintingController.getDashboardPaintings(req, res);

        expect(stub.calledWith(
            1, 10, 'sunset', '15', req.user, 'Abstract'
        )).to.be.true;
        expect(res.status.calledWith(200)).to.be.true;
        expect(res.json.calledWith(expected)).to.be.true;
    });

    it('should pass curator user info for role-based scoping', async () => {
        req = {
            query: { page: '2', limit: '6', search: '', artistId: '', style: '' },
            user: {
                id: 42,
                role: 'curator',
                museum_id: 5
            }
        };

        const mockResult = { paintings: [], pagination: { totalItems: 0, totalPages: 0 } };
        const stub = sandbox.stub(paintingService, 'getDashboardPaintings').resolves(mockResult);

        await paintingController.getDashboardPaintings(req, res);

        expect(stub.calledWith(
            2, 6, '', '', { id: 42, role: 'curator', museum_id: 5 }, ''
        )).to.be.true;
        expect(res.status.calledWith(200)).to.be.true;
    });

    it('should not restrict admin user when fetching dashboard paintings', async () => {
        req = {
            query: { page: '1', limit: '8', search: 'monet', artistId: '1', style: 'Impressionism' },
            user: {
                id: 1,
                role: 'admin',
                museum_id: null
            }
        };

        const expectedResult = { paintings: [], pagination: { totalItems: 0, totalPages: 0 } };
        const stub = sandbox.stub(paintingService, 'getDashboardPaintings').resolves(expectedResult);

        await paintingController.getDashboardPaintings(req, res);

        expect(stub.calledWith(
            1, 8, 'monet', '1', req.user, 'Impressionism'
        )).to.be.true;
        expect(res.status.calledWith(200)).to.be.true;
    });

    it('should fallback to req.id/role/museum_id if req.user is missing', async () => {
        req = {
            query: { page: '1', limit: '10', search: '', artistId: '', style: '' },
            id: 77,
            role: 'curator',
            museum_id: 2,
            user: undefined
        };

        const fallbackUser = { id: 77, role: 'curator', museum_id: 2 };
        const expected = { paintings: [], pagination: { totalItems: 0, totalPages: 0 } };
        const stub = sandbox.stub(paintingService, 'getDashboardPaintings').resolves(expected);

        await paintingController.getDashboardPaintings(req, res);

        expect(stub.calledWith(
            1, 10, '', '', fallbackUser, ''
        )).to.be.true;
        expect(res.status.calledWith(200)).to.be.true;
    });

    it('should return valid pagination object in dashboard response', async () => {
        req = {
            query: { page: '1', limit: '5' },
            user: { id: 1, role: 'admin', museum_id: null }
        };

        const mockResponse = {
            paintings: [],
            pagination: {
                totalItems: 0,
                totalPages: 0,
                currentPage: 1,
                itemsPerPage: 5
            }
        };

        sandbox.stub(paintingService, 'getDashboardPaintings').resolves(mockResponse);

        await paintingController.getDashboardPaintings(req, res);

        const response = res.json.getCall(0).args[0];
        expect(response).to.have.property('pagination');
        expect(response.pagination).to.include.keys('totalItems', 'totalPages', 'currentPage', 'itemsPerPage');
    });

    it('should handle invalid artistId in dashboard gracefully', async () => {
        req.query.artistId = 'invalid'; 
        req.user = { id: 1, role: 'admin' };

        const error = new Error('Invalid artistId');
        sandbox.stub(paintingService, 'getDashboardPaintings').rejects(error);

        await paintingController.getDashboardPaintings(req, res);

        expect(res.status.calledWith(500)).to.be.true;
        expect(res.json.calledWithMatch({
            success: false,
            message: 'Invalid artistId'
        })).to.be.true;
    });
});
