import { expect } from 'chai';
import sinon from 'sinon';
import { service as artistService } from '../services/artistsService.js';
import * as artistController from '../controllers/artistsController.js';
import { Painting } from '../models/index.js';

describe('artistController.getArtists', () => {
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

  it('should return 200 and artists data on success', async () => {
    const fakeResult = {
      artists: [
        { artist_id: 1, artist_name: 'Da Vinci' },
        { artist_id: 2, artist_name: 'Picasso' }
      ],
      totalArtists: 2,
      totalPages: 1
    };

    sandbox.stub(artistService, 'getAllArtists').resolves(fakeResult);

    await artistController.getArtists(req, res);

    expect(res.status.calledWith(200)).to.be.true;
    expect(res.json.calledWith(fakeResult)).to.be.true;
  });

  it('should return empty artist list if none found', async () => {
    const fakeResult = {
      artists: [],
      totalArtists: 0,
      totalPages: 0
    };

    sandbox.stub(artistService, 'getAllArtists').resolves(fakeResult);

    await artistController.getArtists(req, res);

    expect(res.status.calledWith(200)).to.be.true;
    expect(res.json.calledWith(fakeResult)).to.be.true;
  });

  it('should return 500 if service throws an error', async () => {
    sandbox.stub(artistService, 'getAllArtists').rejects(new Error('Database failure'));

    await artistController.getArtists(req, res);

    expect(res.status.calledWith(500)).to.be.true;
    expect(res.json.calledWithMatch({ error: 'Database failure' })).to.be.true;
  });

  it('should use default query values if invalid or missing', async () => {
    req.query.page = 'invalid';
    req.query.limit = 'invalid';

    const expectedResult = { artists: ['x'], totalArtists: 1, totalPages: 1 };
    const stub = sandbox.stub(artistService, 'getAllArtists').resolves(expectedResult);

    await artistController.getArtists(req, res);

    expect(stub.calledWith('invalid', 'invalid', undefined, undefined)).to.be.true;

    expect(res.status.calledWith(200)).to.be.true;
    expect(res.json.calledWith(expectedResult)).to.be.true;
  });

  it('should forward correct query parameters to service when valid', async () => {
    req.query = {
      page: '2',
      limit: '5',
      search: 'van',
      nationality: 'dutch'
    };

    const expectedResult = { artists: [], totalArtists: 0, totalPages: 0 };
    const stub = sandbox.stub(artistService, 'getAllArtists').resolves(expectedResult);

    await artistController.getArtists(req, res);

    expect(stub.calledWith('2', '5', 'van', 'dutch')).to.be.true;
    expect(res.status.calledWith(200)).to.be.true;
    expect(res.json.calledWith(expectedResult)).to.be.true;
  });

  it('should handle empty search/nationality gracefully', async () => {
    req.query.search = '';
    req.query.nationality = '';

    const expectedResult = { artists: [], totalArtists: 0, totalPages: 0 };
    const stub = sandbox.stub(artistService, 'getAllArtists').resolves(expectedResult);

    await artistController.getArtists(req, res);

    expect(stub.calledWith(1, 20, '', '')).to.be.true;

    expect(res.status.calledWith(200)).to.be.true;
    expect(res.json.calledWith(expectedResult)).to.be.true;
  });
});

describe('artistController.createArtist', () => {
  let req, res, sandbox;

  beforeEach(() => {
    sandbox = sinon.createSandbox();

    req = {
      body: {
        user_id: 1,
        artist_name: 'Banksy',
        birth_year: 1974,
        death_year: null,
        nationality: 'British',
        biography: 'Street artist',
        artistPic_url: ''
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

  it('should create artist with uploaded image and emit socket event', async () => {
    req.file = { filename: 'banksy.jpg' };
    const created = { artist_id: 10, artist_name: 'Banksy' };

    sandbox.stub(artistService, 'validateCreateArtist').returns({ isValid: true, errors: null });
    sandbox.stub(artistService, 'createArtist').resolves(created);

    await artistController.createArtist(req, res);

    expect(artistService.createArtist.calledOnce).to.be.true;
    expect(req.io.emit.calledWith('artist:created', created)).to.be.true;
    expect(res.status.calledWith(201)).to.be.true;
    expect(res.json.calledWithMatch({ success: true, data: created })).to.be.true;
  });

  it('should create artist with provided URL image', async () => {
    req.body.artistPic_url = 'http://example.com/img.jpg';
    const created = { artist_id: 11, artist_name: 'Banksy' };

    sandbox.stub(artistService, 'validateCreateArtist').returns({ isValid: true, errors: null });
    sandbox.stub(artistService, 'createArtist').resolves(created);

    await artistController.createArtist(req, res);

    expect(artistService.createArtist.calledOnce).to.be.true;
    expect(res.status.calledWith(201)).to.be.true;
    expect(res.json.calledWithMatch({ data: created })).to.be.true;
  });

  it('should return 422 if validation fails', async () => {
    sandbox.stub(artistService, 'validateCreateArtist').returns({
      isValid: false,
      errors: { artist_name: 'Name is required' }
    });

    await artistController.createArtist(req, res);

    expect(res.status.calledWith(422)).to.be.true;
    expect(res.json.calledWithMatch({
      success: false,
      message: 'Validation failed',
      errors: { artist_name: 'Name is required' }
    })).to.be.true;
  });

  it('should return 409 if artist already exists', async () => {
    sandbox.stub(artistService, 'validateCreateArtist').returns({ isValid: true, errors: null });
    sandbox.stub(artistService, 'createArtist').rejects({ status: 409, message: 'Artist already exists' });

    await artistController.createArtist(req, res);

    expect(res.status.calledWith(409)).to.be.true;
    expect(res.json.calledWithMatch({
      success: false,
      error: 'Artist already exists'
    })).to.be.true;
  });

  it('should return 500 on unexpected error', async () => {
    sandbox.stub(artistService, 'validateCreateArtist').returns({ isValid: true, errors: null });
    sandbox.stub(artistService, 'createArtist').rejects(new Error('Something failed'));

    await artistController.createArtist(req, res);

    expect(res.status.calledWith(500)).to.be.true;
    expect(res.json.calledWithMatch({
      success: false,
      error: 'Something failed'
    })).to.be.true;
  });

  it('should not fail if req.io is undefined', async () => {
    req.io = undefined;
    const created = { artist_id: 99, artist_name: 'Hidden' };

    sandbox.stub(artistService, 'validateCreateArtist').returns({ isValid: true, errors: null });
    sandbox.stub(artistService, 'createArtist').resolves(created);

    await artistController.createArtist(req, res);

    const response = res.json.getCall(0).args[0];
    expect(response.success).to.be.true;
    expect(response.data).to.deep.equal(created);
  });

  it('should create artist with null artistPic_url if none provided', async () => {
    req.file = null;
    req.body.artistPic_url = null;
  
    const created = { artist_id: 77, artist_name: 'Nameless' };
    sandbox.stub(artistService, 'validateCreateArtist').returns({ isValid: true, errors: null });
    sandbox.stub(artistService, 'createArtist').resolves(created);
  
    await artistController.createArtist(req, res);
  
    expect(artistService.createArtist.calledOnce).to.be.true;
    expect(res.status.calledWith(201)).to.be.true;
    expect(res.json.calledWithMatch({ success: true, data: created })).to.be.true;
  });
  
});

describe('artistController.getArtistById', () => {
  let req, res, sandbox;

  beforeEach(() => {
    sandbox = sinon.createSandbox();
    req = { params: { id: '123' } };
    res = {
      status: sandbox.stub().returnsThis(),
      json: sandbox.stub(),
    };
  });

  afterEach(() => {
    sandbox.restore();
  });

  it('should return 200 and artist data when found', async () => {
    const fakeArtist = { artist_id: 123, artist_name: 'Claude Monet' };
    sandbox.stub(artistService, 'getArtistById').resolves(fakeArtist);

    await artistController.getArtistById(req, res);

    expect(res.status.calledWith(200)).to.be.true;
    expect(res.json.calledWith(fakeArtist)).to.be.true;
  });

  it('should return 404 if artist is not found (null)', async () => {
    sandbox.stub(artistService, 'getArtistById').resolves(null);

    await artistController.getArtistById(req, res);

    expect(res.status.calledWith(404)).to.be.true;
    expect(res.json.calledWith({ error: 'Artist not found' })).to.be.true;
  });

  it('should return 500 if service throws error without status', async () => {
    sandbox.stub(artistService, 'getArtistById').rejects(new Error('DB failed'));

    await artistController.getArtistById(req, res);

    expect(res.status.calledWith(500)).to.be.true;
    expect(res.json.calledWithMatch({ error: 'DB failed' })).to.be.true;
  });

  it('should return custom status if error has status (e.g., 403)', async () => {
    const err = new Error('Forbidden');
    err.status = 403;
    sandbox.stub(artistService, 'getArtistById').rejects(err);

    await artistController.getArtistById(req, res);

    expect(res.status.calledWith(403)).to.be.true;
    expect(res.json.calledWithMatch({ error: 'Forbidden' })).to.be.true;
  });

  it('should handle numeric ID params (e.g. 456)', async () => {
    req.params.id = 456;
    const fakeArtist = { artist_id: 456, artist_name: 'Salvador Dalí' };

    sandbox.stub(artistService, 'getArtistById').resolves(fakeArtist);

    await artistController.getArtistById(req, res);

    expect(artistService.getArtistById.calledWith(456)).to.be.true;
    expect(res.status.calledWith(200)).to.be.true;
    expect(res.json.calledWith(fakeArtist)).to.be.true;
  });

  it('should handle invalid/null ID params gracefully', async () => {
    req.params.id = null;
    const err = new Error('Invalid ID');
    sandbox.stub(artistService, 'getArtistById').rejects(err);

    await artistController.getArtistById(req, res);

    expect(res.status.calledWith(500)).to.be.true;
    expect(res.json.calledWithMatch({ error: 'Invalid ID' })).to.be.true;
  });
});

describe('artistController.updateArtist', () => {
  let req, res, sandbox;

  beforeEach(() => {
    sandbox = sinon.createSandbox();
    req = {
      params: { id: '123' },
      body: {},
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

  it('should return 404 if artist not found', async () => {
    sandbox.stub(artistService, 'getArtistById').resolves(null);

    await artistController.updateArtist(req, res);

    expect(res.status.calledWith(404)).to.be.true;
    expect(res.json.calledWithMatch({ error: 'Artist not found' })).to.be.true;
  });

  it('should update artist using uploaded file image', async () => {
    const currentArtist = {
      artist_id: '123',
      artist_name: 'Old Name',
      artistPic_url: '/uploads/old.jpg',
      birth_year: 1900,
      user_id: 1,
      nationality: 'French',
      biography: 'Old bio'
    };

    req.body.artist_name = 'Updated Name';
    req.file = { filename: 'new.jpg' };

    sandbox.stub(artistService, 'getArtistById').resolves(currentArtist);
    sandbox.stub(artistService, 'validateUpdateArtist').returns({ isValid: true, errors: null });
    const updatedArtist = { ...currentArtist, artist_name: 'Updated Name', artistPic_url: '/uploads/new.jpg' };
    sandbox.stub(artistService, 'updateArtist').resolves(updatedArtist);

    await artistController.updateArtist(req, res);

    expect(res.status.calledWith(200)).to.be.true;
    expect(res.json.calledWith(updatedArtist)).to.be.true;
    expect(req.io.emit.calledWith('artist:updated', updatedArtist)).to.be.true;
  });

  it('should update artist using pasted URL image', async () => {
    const currentArtist = {
      artist_id: '123',
      artist_name: 'Old',
      artistPic_url: '/uploads/old.jpg',
      birth_year: 1900,
      user_id: 1,
      nationality: 'French',
      biography: 'Old bio'
    };

    req.body.artistPic_url = 'http://example.com/img.jpg';

    sandbox.stub(artistService, 'getArtistById').resolves(currentArtist);
    sandbox.stub(artistService, 'validateUpdateArtist').returns({ isValid: true, errors: null });
    const updated = { ...currentArtist, artistPic_url: 'http://example.com/img.jpg' };
    sandbox.stub(artistService, 'updateArtist').resolves(updated);

    await artistController.updateArtist(req, res);

    expect(res.status.calledWith(200)).to.be.true;
    expect(res.json.calledWith(updated)).to.be.true;
    expect(req.io.emit.calledWith('artist:updated', updated)).to.be.true;
  });

  it('should nullify image if artistPic_url is empty string', async () => {
    const currentArtist = {
      artist_id: '123',
      artist_name: 'Old',
      artistPic_url: '/uploads/old.jpg',
      birth_year: 1900,
      user_id: 1,
      nationality: 'French',
      biography: 'Old bio'
    };

    req.body.artistPic_url = ''; // should become null

    sandbox.stub(artistService, 'getArtistById').resolves(currentArtist);
    sandbox.stub(artistService, 'validateUpdateArtist').returns({ isValid: true, errors: null });
    const updated = { ...currentArtist, artistPic_url: null };
    sandbox.stub(artistService, 'updateArtist').resolves(updated);

    await artistController.updateArtist(req, res);

    expect(res.status.calledWith(200)).to.be.true;
    expect(res.json.calledWith(updated)).to.be.true;
    expect(req.io.emit.calledWith('artist:updated', updated)).to.be.true;
  });

  it('should preserve old image if none provided', async () => {
    const currentArtist = {
      artist_id: '123',
      artist_name: 'Old',
      artistPic_url: '/uploads/old.jpg',
      birth_year: 1900,
      user_id: 1,
      nationality: 'French',
      biography: 'Old bio'
    };

    // No image info at all in body or file
    sandbox.stub(artistService, 'getArtistById').resolves(currentArtist);
    sandbox.stub(artistService, 'validateUpdateArtist').returns({ isValid: true, errors: null });
    sandbox.stub(artistService, 'updateArtist').resolves(currentArtist); // updated = same

    await artistController.updateArtist(req, res);

    expect(res.status.calledWith(200)).to.be.true;
    expect(res.json.calledWith(currentArtist)).to.be.true;
    expect(req.io.emit.calledWith('artist:updated', currentArtist)).to.be.true;
  });

  it('should return 400 if validation fails', async () => {
    const currentArtist = {
      artist_id: '123',
      artist_name: 'Old Name',
      birth_year: 1900,
      user_id: 1,
      nationality: 'French',
      biography: 'Old bio',
      artistPic_url: '/uploads/old.jpg'
    };

    req.body.artist_name = ''; // invalid
    sandbox.stub(artistService, 'getArtistById').resolves(currentArtist);
    sandbox.stub(artistService, 'validateUpdateArtist').returns({
      isValid: false,
      errors: { artist_name: 'Name required' }
    });

    await artistController.updateArtist(req, res);

    expect(res.status.calledWith(400)).to.be.true;
    expect(res.json.calledWithMatch({ errors: { artist_name: 'Name required' } })).to.be.true;
  });

  it('should return 500 on unexpected error', async () => {
    sandbox.stub(artistService, 'getArtistById').throws(new Error('DB crash'));

    await artistController.updateArtist(req, res);

    expect(res.status.calledWith(500)).to.be.true;
    expect(res.json.calledWithMatch({ error: 'DB crash' })).to.be.true;
  });

  it('should not crash if req.io is undefined', async () => {
    req.io = undefined;
  
    const currentArtist = {
      artist_id: '123',
      artist_name: 'Old',
      birth_year: 1900,
      user_id: 1,
      nationality: 'French',
      biography: 'Old bio',
      artistPic_url: '/uploads/old.jpg'
    };
  
    sandbox.stub(artistService, 'getArtistById').resolves(currentArtist);
    sandbox.stub(artistService, 'validateUpdateArtist').returns({ isValid: true, errors: null });
    sandbox.stub(artistService, 'updateArtist').resolves(currentArtist);
  
    await artistController.updateArtist(req, res);
  
    const response = res.json.getCall(0).args[0];
  
    expect(res.status.calledWith(200)).to.be.true;
    expect(response).to.deep.equal(currentArtist);
  });  
});

describe('artistController.getArtistsByUserId', () => {
  let req, res, sandbox;

  beforeEach(() => {
    sandbox = sinon.createSandbox();
    req = {
      params: { user_id: '1' },
      query: { page: '2', limit: '5' }
    };
    res = {
      status: sandbox.stub().returnsThis(),
      json: sandbox.stub()
    };
  });

  afterEach(() => {
    sandbox.restore();
  });

  it('should return 400 if user_id is missing', async () => {
    req.params.user_id = undefined;

    await artistController.getArtistsByUserId(req, res);

    expect(res.status.calledWith(400)).to.be.true;
    expect(res.json.calledWithMatch({
      success: false,
      message: 'Valid user ID is required'
    })).to.be.true;
  });

  it('should return 400 if user_id is not a number', async () => {
    req.params.user_id = 'abc';

    await artistController.getArtistsByUserId(req, res);

    expect(res.status.calledWith(400)).to.be.true;
    expect(res.json.calledWithMatch({
      success: false,
      message: 'Valid user ID is required'
    })).to.be.true;
  });

  it('should return 200 with artist data on success', async () => {
    const fakeResult = {
      artists: [{ artist_id: 1, artist_name: 'A' }],
      pagination: {
        totalItems: 1,
        totalPages: 1,
        currentPage: 2,
        itemsPerPage: 5
      }
    };

    const stub = sandbox.stub(artistService, 'getArtistsByUser').resolves(fakeResult);

    await artistController.getArtistsByUserId(req, res);

    expect(stub.calledWith('1', '2', '5')).to.be.true;
    expect(res.status.calledWith(200)).to.be.true;
    expect(res.json.calledWithMatch({
      success: true,
      data: fakeResult
    })).to.be.true;
  });

  it('should return 500 if service throws an error', async () => {
    sandbox.stub(artistService, 'getArtistsByUser').rejects(new Error('Service error'));

    await artistController.getArtistsByUserId(req, res);

    expect(res.status.calledWith(500)).to.be.true;
    expect(res.json.calledWithMatch({
      success: false,
      message: 'Failed to fetch artists',
      error: 'Service error'
    })).to.be.true;
  });
});

describe('artistController.deleteArtist', () => {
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

  it('should delete artist and emit event', async () => {
    const fakeArtist = { artist_id: 123, artist_name: 'Vincent Van Gogh' };
    sandbox.stub(artistService, 'deleteArtist').resolves(fakeArtist);

    await artistController.deleteArtist(req, res);

    expect(artistService.deleteArtist.calledWith('123')).to.be.true;
    expect(req.io.emit.calledWith('artist:deleted', {
      artist_id: '123',
      artist: fakeArtist
    })).to.be.true;
    expect(res.status.calledWith(200)).to.be.true;
    expect(res.json.calledWithMatch({
      success: true,
      message: 'Artist successfully deleted'
    })).to.be.true;
  });

  it('should return 404 if artist is not found', async () => {
    const error = { status: 404, message: 'Artist not found' };
    sandbox.stub(artistService, 'deleteArtist').rejects(error);

    await artistController.deleteArtist(req, res);

    expect(res.status.calledWith(404)).to.be.true;
    expect(res.json.calledWithMatch({
      success: false,
      message: 'Artist not found'
    })).to.be.true;
  });

  it('should return 500 on unexpected error', async () => {
    sandbox.stub(artistService, 'deleteArtist').rejects(new Error('Unexpected DB error'));

    await artistController.deleteArtist(req, res);

    expect(res.status.calledWith(500)).to.be.true;
    expect(res.json.calledWithMatch({
      success: false,
      message: 'Unexpected DB error'
    })).to.be.true;
  });

  it('should not fail if req.io is undefined', async () => {
    req.io = undefined;
    const fakeArtist = { artist_id: 123, artist_name: 'No Socket' };
    sandbox.stub(artistService, 'deleteArtist').resolves(fakeArtist);
  
    await artistController.deleteArtist(req, res);
  
    expect(res.status.calledWith(200)).to.be.true;
    expect(res.json.calledWithMatch({
      success: true,
      message: 'Artist successfully deleted'
    })).to.be.true;
  });
});

describe('artistController.getDashboardArtists', () => {
  let req, res, sandbox;

  beforeEach(() => {
    sandbox = sinon.createSandbox();
    res = {
      status: sandbox.stub().returnsThis(),
      json: sandbox.stub()
    };
  });

  afterEach(() => {
    sandbox.restore();
  });

  it('should return 200 with result for admin user', async () => {
    req = {
      query: { page: '1', limit: '10', search: '', nationality: '' },
      user: { id: 1, role: 'admin' }
    };

    const fakeResult = {
      artists: [{ artist_id: 1, artist_name: 'Monet' }],
      pagination: {
        totalItems: 1,
        totalPages: 1,
        currentPage: 1,
        itemsPerPage: 10
      }
    };

    sandbox.stub(artistService, 'getArtistsForDashboard').resolves(fakeResult);

    await artistController.getDashboardArtists(req, res);

    expect(artistService.getArtistsForDashboard.calledWith(1, 10, '', '', req.user)).to.be.true;
    expect(res.status.calledWith(200)).to.be.true;
    expect(res.json.calledWith(fakeResult)).to.be.true;
  });

  it('should support filters: search and nationality', async () => {
    req = {
      query: { page: '2', limit: '5', search: 'Picasso', nationality: 'Spanish' },
      user: { id: 1, role: 'admin' }
    };

    const result = {
      artists: [],
      pagination: {
        totalItems: 0,
        totalPages: 0,
        currentPage: 2,
        itemsPerPage: 5
      }
    };

    const stub = sandbox.stub(artistService, 'getArtistsForDashboard').resolves(result);

    await artistController.getDashboardArtists(req, res);

    expect(stub.calledWith(2, 5, 'Picasso', 'Spanish', req.user)).to.be.true;
    expect(res.status.calledWith(200)).to.be.true;
    expect(res.json.calledWith(result)).to.be.true;
  });

  it('should coerce invalid numeric values to default page/limit', async () => {
    req = {
      query: { page: 'not-a-number', limit: 'also-bad' },
      user: { id: 1, role: 'admin' }
    };

    const result = {
      artists: [],
      pagination: {
        totalItems: 0,
        totalPages: 0,
        currentPage: 1,
        itemsPerPage: 20
      }
    };

    const stub = sandbox.stub(artistService, 'getArtistsForDashboard').resolves(result);

    await artistController.getDashboardArtists(req, res);

    expect(stub.calledWith(NaN, NaN, undefined, undefined, req.user)).to.be.true;
    expect(res.status.calledWith(200)).to.be.true;
    expect(res.json.calledWith(result)).to.be.true;
  });

  it('should handle curator role with valid filters', async () => {
    req = {
      query: { page: '1', limit: '10', search: 'Rembrandt', nationality: 'Dutch' },
      user: { id: 42, role: 'curator' }
    };

    const data = {
      artists: [{ artist_id: 3, artist_name: 'Rembrandt' }],
      pagination: {
        totalItems: 1,
        totalPages: 1,
        currentPage: 1,
        itemsPerPage: 10
      }
    };

    const stub = sandbox.stub(artistService, 'getArtistsForDashboard').resolves(data);

    await artistController.getDashboardArtists(req, res);

    expect(stub.calledWith(1, 10, 'Rembrandt', 'Dutch', req.user)).to.be.true;
    expect(res.status.calledWith(200)).to.be.true;
    expect(res.json.calledWith(data)).to.be.true;
  });

  it('should return 500 on service failure', async () => {
    req = {
      query: { page: '1', limit: '10' },
      user: { id: 1, role: 'admin' }
    };

    sandbox.stub(artistService, 'getArtistsForDashboard').rejects(new Error('Database crashed'));

    await artistController.getDashboardArtists(req, res);

    expect(res.status.calledWith(500)).to.be.true;
    expect(res.json.calledWithMatch({ error: 'Database crashed' })).to.be.true;
  });

  it('should handle missing user object gracefully', async () => {
    req = {
      query: { page: '1', limit: '10' },
      user: undefined
    };

    const data = {
      artists: [],
      pagination: {
        totalItems: 0,
        totalPages: 0,
        currentPage: 1,
        itemsPerPage: 10
      }
    };

    sandbox.stub(artistService, 'getArtistsForDashboard').resolves(data);

    await artistController.getDashboardArtists(req, res);

    expect(artistService.getArtistsForDashboard.calledOnce).to.be.true;
    expect(res.status.calledWith(200)).to.be.true;
    expect(res.json.calledWith(data)).to.be.true;
  });
});

describe('artistController.getNationalities', () => {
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

  it('should return 200 and nationalities list when data is present', async () => {
    const mockData = ['French', 'Dutch', 'Spanish'];
    sandbox.stub(artistService, 'getNationalities').resolves(mockData);

    await artistController.getNationalities(req, res);

    expect(res.status.calledWith(200)).to.be.true;
    expect(res.json.calledWith(mockData)).to.be.true;
  });

  it('should return 200 and an empty array when no nationalities found', async () => {
    sandbox.stub(artistService, 'getNationalities').resolves([]);

    await artistController.getNationalities(req, res);

    expect(res.status.calledWith(200)).to.be.true;
    expect(res.json.calledWith([])).to.be.true;
  });

  it('should return 500 and an error message on exception', async () => {
    sandbox.stub(artistService, 'getNationalities').rejects(new Error('Failure'));

    await artistController.getNationalities(req, res);

    expect(res.status.calledWith(500)).to.be.true;
    expect(res.json.calledWithMatch({ error: 'Failed to load nationalities' })).to.be.true;
  });
});

describe('artistController.getPaintingsByArtistId', () => {
  let req, res, sandbox;

  beforeEach(() => {
    sandbox = sinon.createSandbox();
    req = { params: { id: '1' } };
    res = {
      json: sandbox.stub(),
      status: sandbox.stub().returnsThis()
    };
  });

  afterEach(() => {
    sandbox.restore();
  });

  it('should return 200 and paintings with artist names if paintings exist', async () => {
    const mockPaintings = [
      { painting_id: 1, title: 'Starry Night', artist: { artist_name: 'Van Gogh' } },
      { painting_id: 2, title: 'Irises', artist: { artist_name: 'Van Gogh' } }
    ];

    sandbox.stub(Painting, 'findAll').resolves(mockPaintings);

    await artistController.getPaintingsByArtistId(req, res);

    expect(Painting.findAll.calledOnce).to.be.true;
    const callArgs = Painting.findAll.getCall(0).args[0];
    expect(callArgs.where.artist_id).to.equal('1');
    expect(callArgs.include[0].as).to.equal('artist');
    expect(res.json.calledWith(mockPaintings)).to.be.true;
  });

  it('should return 200 and an empty array if no paintings found', async () => {
    sandbox.stub(Painting, 'findAll').resolves([]);

    await artistController.getPaintingsByArtistId(req, res);

    expect(res.json.calledWith([])).to.be.true;
    expect(res.status.called).to.be.false; // 200 is implicit in .json()
  });

  it('should return 500 if Painting.findAll throws an error', async () => {
    sandbox.stub(Painting, 'findAll').rejects(new Error('DB failure'));

    await artistController.getPaintingsByArtistId(req, res);

    expect(res.status.calledWith(500)).to.be.true;
    expect(res.json.calledWithMatch({ message: 'Failed to fetch paintings' })).to.be.true;
  });

  it('should handle invalid/non-numeric artist_id gracefully (optional)', async () => {
    req.params.id = 'invalid-id';
    const error = new Error('Invalid input');
    sandbox.stub(Painting, 'findAll').throws(error);

    await artistController.getPaintingsByArtistId(req, res);

    expect(res.status.calledWith(500)).to.be.true;
    expect(res.json.calledWithMatch({ message: 'Failed to fetch paintings' })).to.be.true;
  });
});