import { expect } from 'chai';
import sinon from 'sinon';
import { service as artistService } from '../services/artistsService.js';
import * as artistController from '../controllers/artistsController.js';

describe('artistController.getArtists', () => {
  let req, res, sandbox;

  beforeEach(() => {
    sandbox = sinon.createSandbox();
    req = { query: { page: 1, limit: 20, search: '', nationality: '' } };
    res = {
      status: sandbox.stub().returnsThis(),
      json: sandbox.stub()
    };
  });

  afterEach(() => {
    sandbox.restore();
  });

  it('should return 200 and a list of artists', async () => {
    const fakeResult = { data: [{ id: 1, artist_name: 'Picasso' }], total: 1 };
    sandbox.stub(artistService, 'getAllArtists').resolves(fakeResult);

    await artistController.getArtists(req, res);

    expect(res.status.calledWith(200)).to.be.true;
    expect(res.json.calledWith(fakeResult)).to.be.true;
  });

  it('should return 500 on service error', async () => {
    sandbox.stub(artistService, 'getAllArtists').rejects(new Error('DB Error'));

    await artistController.getArtists(req, res);

    expect(res.status.calledWith(500)).to.be.true;
    expect(res.json.calledWithMatch({ error: 'DB Error' })).to.be.true;
  });
});
