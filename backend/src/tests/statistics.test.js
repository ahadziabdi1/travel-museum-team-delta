import { expect } from 'chai';
import sinon from 'sinon';
import esmock from 'esmock';

describe('getStatistics Controller', () => {
    let statisticsServiceMock;
    let statisticsController;
    let req, res;

    before(async () => {
        statisticsServiceMock = {
            getStatisticsData: sinon.stub(),
        };

        statisticsController = await esmock('../controllers/statisticsController.js', {
            '../services/statisticsService.js': statisticsServiceMock,
        });
    });

    beforeEach(() => {
        req = { user: { id: 1, role: 'admin' } };
        res = {
            status: sinon.stub().returnsThis(),
            json: sinon.stub(),
        };
    });

    afterEach(() => {
        sinon.restore();
    });

    it('should return statistics with 200 status on success', async () => {
        const mockData = {
            users: 5,
            exhibitions: 3,
            paintings: 10,
            museums: 2,
            reviews: 0,
        };

        statisticsServiceMock.getStatisticsData.resolves(mockData);

        await statisticsController.getStatistics(req, res);

        expect(res.status.calledOnceWith(200)).to.be.true;
        expect(res.json.calledOnceWith(mockData)).to.be.true;
    });

    it('should return 500 status on error', async () => {
        statisticsServiceMock.getStatisticsData.rejects(new Error('Service error'));

        await statisticsController.getStatistics(req, res);

        expect(res.status.calledOnceWith(500)).to.be.true;
        expect(res.json.calledOnceWith({ error: 'Failed to load statistics' })).to.be.true;
    });

    it('should return 200 with default stats when user is missing', async () => {
        req.user = undefined;

        const defaultStats = {
            users: 0,
            exhibitions: 0,
            paintings: 0,
            museums: 0,
            reviews: 0,
        };

        statisticsServiceMock.getStatisticsData.resolves(defaultStats);

        await statisticsController.getStatistics(req, res);

        expect(res.status.calledOnceWith(200)).to.be.true;
        expect(res.json.calledOnceWith(defaultStats)).to.be.true;
    });

    it('should return 200 with zero stats for unknown user role', async () => {
        req.user = { id: 42, role: 'guest' };

        const zeroStats = {
            users: 0,
            exhibitions: 0,
            paintings: 0,
            museums: 0,
            reviews: 0,
        };

        statisticsServiceMock.getStatisticsData.resolves(zeroStats);

        await statisticsController.getStatistics(req, res);

        expect(res.status.calledOnceWith(200)).to.be.true;
        expect(res.json.calledOnceWith(zeroStats)).to.be.true;
    });

    it('should handle user without role', async () => {
        req.user = { id: 5 }; // missing role

        const defaultStats = {
            users: 0,
            exhibitions: 0,
            paintings: 0,
            museums: 0,
            reviews: 0,
        };

        statisticsServiceMock.getStatisticsData.resolves(defaultStats);

        await statisticsController.getStatistics(req, res);

        expect(res.status.calledOnceWith(200)).to.be.true;
        expect(res.json.calledOnceWith(defaultStats)).to.be.true;
    });

    it('should return 500 if getStatisticsData throws a non-Error', async () => {
        statisticsServiceMock.getStatisticsData.rejects('unexpected failure');

        await statisticsController.getStatistics(req, res);

        expect(res.status.calledOnceWith(500)).to.be.true;
        expect(res.json.calledOnceWith({ error: 'Failed to load statistics' })).to.be.true;
    });
});

describe('getUserMonthlyChart Controller', () => {
    let req, res;

    beforeEach(() => {
        req = { user: { id: 123 } };
        res = {
            status: sinon.stub().returnsThis(),
            json: sinon.stub(),
        };
    });

    afterEach(() => {
        sinon.restore();
    });

    it('should return chart data correctly for last 6 months', async () => {
        const now = new Date();
        const sampleDate = new Date(now.getFullYear(), now.getMonth(), 1);

        const UserMock = {
            findAll: sinon.stub().resolves([
                {
                    month: sampleDate,
                    role: 'visitor',
                    count: '8'
                },
                {
                    month: sampleDate,
                    role: 'curator',
                    count: '3'
                },
            ]),
        };

        const controller = await esmock('../controllers/statisticsController.js', {
            '../models/index.js': { User: UserMock },
        });

        await controller.getUserMonthlyChart(req, res);

        expect(res.status.calledWith(200)).to.be.true;
        const chart = res.json.firstCall.args[0];
        const expectedMonth = sampleDate.toLocaleString('default', {
            month: 'short',
            year: '2-digit',
        });

        const match = chart.find(m => m.month === expectedMonth);
        expect(match).to.exist;
        expect(match.visitor).to.equal(8);
        expect(match.curator).to.equal(3);
        expect(match.total).to.equal(11);
    });
});

describe('getCuratorsStats Controller', () => {
    let req, res;
    let PaintingMock, ExhibitionMock, ArtistMock, UserMock;

    beforeEach(() => {
        req = {};
        res = {
            json: sinon.stub(),
            status: sinon.stub().returnsThis(),
        };

        PaintingMock = { count: sinon.stub() };
        ExhibitionMock = { count: sinon.stub() };
        ArtistMock = { count: sinon.stub() };
        UserMock = { findAll: sinon.stub() };
    });

    afterEach(() => {
        sinon.restore();
    });

    it('should return stats for all curators', async () => {
        UserMock.findAll.resolves([
            { user_id: 1, name: 'Alice', role: 'curator' },
            { user_id: 2, name: 'Bob', role: 'curator' },
        ]);

        PaintingMock.count.resolves(5);
        ExhibitionMock.count.resolves(2);
        ArtistMock.count.resolves(3);

        const { getCuratorsStats } = await esmock('../controllers/statisticsController.js', {
            '../services/statisticsService.js': await esmock('../services/statisticsService.js', {
                '../models/index.js': {
                    User: UserMock,
                    Painting: PaintingMock,
                    Exhibition: ExhibitionMock,
                    Artist: ArtistMock,
                },
                '../services/loggerService.js': { info: () => { }, error: () => { }, debug: () => { } },
            }),
        });

        await getCuratorsStats(req, res);

        expect(res.json.calledOnce).to.be.true;

        const response = res.json.firstCall.args[0];
        expect(response.success).to.be.true;
        expect(response.data).to.have.lengthOf(2);
        response.data.forEach(stat => {
            expect(stat).to.have.property('paintings_count', 5);
            expect(stat).to.have.property('exhibitions_count', 2);
            expect(stat).to.have.property('artists_count', 3);
        });
    });

    it('should return empty data if no curators found', async () => {
        UserMock.findAll.resolves([]); // No curators

        const { getCuratorsStats } = await esmock('../controllers/statisticsController.js', {
            '../services/statisticsService.js': await esmock('../services/statisticsService.js', {
                '../models/index.js': {
                    User: UserMock,
                    Painting: PaintingMock,
                    Exhibition: ExhibitionMock,
                    Artist: ArtistMock,
                },
                '../services/loggerService.js': { info: () => { }, error: () => { }, debug: () => { } },
            }),
        });

        await getCuratorsStats(req, res);

        expect(res.json.calledOnce).to.be.true;
        const response = res.json.firstCall.args[0];
        expect(response.success).to.be.true;
        expect(response.data).to.be.an('array').that.is.empty;
    });

    it('should return 500 if service throws an error', async () => {
        const error = new Error('DB failed');
        UserMock.findAll.rejects(error);

        const { getCuratorsStats } = await esmock('../controllers/statisticsController.js', {
            '../services/statisticsService.js': await esmock('../services/statisticsService.js', {
                '../models/index.js': {
                    User: UserMock,
                    Painting: PaintingMock,
                    Exhibition: ExhibitionMock,
                    Artist: ArtistMock,
                },
                '../services/loggerService.js': { info: () => { }, error: () => { }, debug: () => { } },
            }),
        });

        await getCuratorsStats(req, res);

        expect(res.status.calledWith(500)).to.be.true;
        const response = res.json.firstCall.args[0];
        expect(response.success).to.be.false;
        expect(response.message).to.include('DB failed');
    });
});

describe('getActiveUserTimestamps Controller', () => {
    let req, res;
    let UserMock;

    beforeEach(() => {
        req = { user: { user_id: 1 } };
        res = {
            status: sinon.stub().returnsThis(),
            json: sinon.stub(),
        };

        UserMock = { findAll: sinon.stub() };
    });

    afterEach(() => {
        sinon.restore();
    });

    it('should return mapped user activity timestamps', async () => {
        const fakeDate = new Date('2025-05-25T12:34:56Z');
        sinon.useFakeTimers(fakeDate);

        UserMock.findAll.resolves([
            {
                user_id: 2,
                role: 'visitor',
                updatedAt: new Date('2025-05-24T14:00:00Z'),
            },
            {
                user_id: 3,
                role: 'curator',
                updatedAt: new Date('2025-05-23T10:00:00Z'),
            },
        ]);

        const { getActiveUserTimestamps } = await esmock('../controllers/statisticsController.js', {
            '../services/statisticsService.js': await esmock('../services/statisticsService.js', {
                '../models/index.js': { User: UserMock },
                '../services/statisticsService.js': { info: () => { }, error: () => { }, debug: () => { } },
            }),
        });

        await getActiveUserTimestamps(req, res);

        expect(res.status.calledWith(200)).to.be.true;
        const result = res.json.firstCall.args[0];
        expect(result).to.be.an('array').with.lengthOf(2);
        expect(result[0]).to.have.all.keys('user_id', 'role', 'timestamp', 'dayOfWeek', 'hour');
    });

    it('should exclude the requesting user from results', async () => {
        req.user.user_id = 5;
        UserMock.findAll.resolves([]);

        const { getActiveUserTimestamps } = await esmock('../controllers/statisticsController.js', {
            '../services/statisticsService.js': await esmock('../services/statisticsService.js', {
                '../models/index.js': { User: UserMock },
                '../services/statisticsService.js': { info: () => { }, error: () => { }, debug: () => { } },
            }),
        });

        await getActiveUserTimestamps(req, res);

        expect(UserMock.findAll.calledOnce).to.be.true;
        expect(res.status.calledWith(200)).to.be.true;
        expect(res.json.firstCall.args[0]).to.be.an('array').that.is.empty;
    });

    it('should return 500 on service error', async () => {
        UserMock.findAll.rejects(new Error('DB failure'));

        const { getActiveUserTimestamps } = await esmock('../controllers/statisticsController.js', {
            '../services/statisticsService.js': await esmock('../services/statisticsService.js', {
                '../models/index.js': { User: UserMock },
                '../services/statisticsService.js': { info: () => { }, error: () => { }, debug: () => { } },
            }),
        });

        await getActiveUserTimestamps(req, res);

        expect(res.status.calledWith(500)).to.be.true;
        expect(res.json.firstCall.args[0]).to.have.property('error');
        expect(res.json.firstCall.args[0].error).to.include('Failed to load user activity');
    });
});

describe('getUserBlockStats Controller', () => {
    let req, res, UserMock;

    beforeEach(() => {
        req = { user: { user_id: 1 } };
        res = {
            status: sinon.stub().returnsThis(),
            json: sinon.stub(),
        };
        UserMock = { findAll: sinon.stub() };
    });

    afterEach(() => {
        sinon.restore();
    });

    it('should return blocked status statistics', async () => {
        UserMock.findAll.resolves([
            { role: 'visitor', is_blocked: false, count: 5 },
            { role: 'visitor', is_blocked: true, count: 2 },
            { role: 'curator', is_blocked: false, count: 3 },
        ]);

        const { getUserBlockStats } = await esmock('../controllers/statisticsController.js', {
            '../services/statisticsService.js': await esmock('../services/statisticsService.js', {
                '../models/index.js': { User: UserMock },
                '../services/statisticsService.js': {
                    info: () => { },
                    error: () => { },
                    debug: () => { },
                },
            }),
        });

        await getUserBlockStats(req, res);

        expect(res.status.calledWith(200)).to.be.true;
        expect(res.json.calledOnce).to.be.true;

        const data = res.json.firstCall.args[0];
        expect(data.success).to.be.true;
        expect(data.data.visitor.active).to.equal(5);
        expect(data.data.visitor.blocked).to.equal(2);
        expect(data.data.curator.active).to.equal(3);
        expect(data.data.curator.blocked).to.equal(0);
    });

    it('should return 500 if service throws error', async () => {
        UserMock.findAll.rejects(new Error('DB error'));

        const { getUserBlockStats } = await esmock('../controllers/statisticsController.js', {
            '../services/statisticsService.js': await esmock('../services/statisticsService.js', {
                '../models/index.js': { User: UserMock },
                '../services/statisticsService.js': {
                    info: () => { },
                    error: () => { },
                    debug: () => { },
                },
            }),
        });

        await getUserBlockStats(req, res);

        expect(res.status.calledWith(500)).to.be.true;
        expect(res.json.firstCall.args[0]).to.deep.equal({
            success: false,
            message: 'Failed to load blocked status statistics',
        });
    });
});

describe('getCuratorPaintingsFavoriteStats Controller', () => {
    let req, res, PaintingMock;

    beforeEach(() => {
        req = { params: { curatorId: 7 } };
        res = {
            json: sinon.stub(),
            status: sinon.stub().returnsThis(),
        };
        PaintingMock = { findAll: sinon.stub() };
    });

    afterEach(() => {
        sinon.restore();
    });

    it('should return top favorited paintings', async () => {
        PaintingMock.findAll.resolves([
            {
                painting_id: 1,
                painting_title: 'Starry Night',
                get: () => '10'
            },
            {
                painting_id: 2,
                painting_title: 'The Scream',
                get: () => '8'
            }
        ]);

        const { getCuratorPaintingsFavoriteStats } = await esmock('../controllers/statisticsController.js', {
            '../services/statisticsService.js': await esmock('../services/statisticsService.js', {
                '../models/index.js': { Painting: PaintingMock, User: {} },
                '../services/loggerService.js': {
                    info: () => { },
                    error: () => { },
                    debug: () => { }
                },
                sequelize: { Sequelize: { fn: () => { }, col: () => { }, literal: () => { } } }
            }),
        });

        await getCuratorPaintingsFavoriteStats(req, res);

        expect(res.status.called).to.be.false;
        expect(res.json.calledOnce).to.be.true;

        const responseData = res.json.firstCall.args[0];
        expect(responseData.success).to.be.true;
        expect(responseData.data).to.deep.equal([
            { painting_id: 1, painting_title: 'Starry Night', favorite_count: 10 },
            { painting_id: 2, painting_title: 'The Scream', favorite_count: 8 }
        ]);
    });

    it('should return 500 if service throws error', async () => {
        PaintingMock.findAll.rejects(new Error('Database failure'));

        const { getCuratorPaintingsFavoriteStats } = await esmock('../controllers/statisticsController.js', {
            '../services/statisticsService.js': await esmock('../services/statisticsService.js', {
                '../models/index.js': { Painting: PaintingMock, User: {} },
                '../services/loggerService.js': {
                    info: () => { },
                    error: () => { },
                    debug: () => { }
                },
                sequelize: { Sequelize: { fn: () => { }, col: () => { }, literal: () => { } } }
            }),
        });

        await getCuratorPaintingsFavoriteStats(req, res);

        expect(res.status.calledWith(500)).to.be.true;
        const response = res.json.firstCall.args[0];
        expect(response.success).to.be.false;
        expect(response.message).to.include('Database failure');
    });
});
