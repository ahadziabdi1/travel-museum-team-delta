import { expect } from 'chai';
import sinon from 'sinon';
import { service as artistService } from '../services/artistsService.js';
import * as artistController from '../controllers/artistsController.js';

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

