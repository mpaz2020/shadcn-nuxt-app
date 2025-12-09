import * as userController from '../controller/user'
import * as roleController from '../controller/role'

const router = createRouter()


router.get('/users', defineEventHandler(userController.getAll));
router.get('/users/:id', defineEventHandler(userController.getById));
router.post('/users', defineEventHandler(userController.create));
router.put('/users/:id', defineEventHandler(userController.update));
router.delete('/users/:id', defineEventHandler(userController.destroy));
router.get('/hello', defineEventHandler(event => sayHello()));
router.get('/roles', defineEventHandler(roleController.getAll));

export default useBase("/api/v1", defineEventHandler(async (event) => {

    if (!event.context.user) {
        throw createError({
            statusCode: 401
        });
    }
    return await router.handler(event);
}));