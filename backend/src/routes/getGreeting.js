const GREETING = 'Bonjour from the backend!';

module.exports = async (req, res) => {
    res.send({
        greeting: GREETING,
    });
};
