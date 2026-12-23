const router = require('express').Router();
const controller = require('../controllers/profileController');
const validate = require('../middleware/validateProfile');

router.get('/', controller.getAll);
router.get('/:id', controller.getOne);
router.post('/', validate, controller.create);
router.put('/:id', validate, controller.update);
router.delete('/:id', controller.remove);

module.exports = router;
