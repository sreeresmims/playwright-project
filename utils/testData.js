module.exports = {
    username: 'standard_user',
    password: 'secret_sauce',
    firstName: 'sree',
    lastName: 'resmi',
    postalCode: '690006',

    loginData:[
        {
            username: 'standard_user',
            password: 'secret_sauce',
            expectedResult: 'success'
        } ,
        {
            username: 'standard_user',
            password: 'wrongPassword',
            expectedResult: 'failure'
        },
        {
          username: 'wrongUser',
            password: 'secret_sauce',
            expectedResult: 'failure'  
        }
    ]
};