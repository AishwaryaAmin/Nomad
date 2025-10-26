	module.exports = (fn) => {    // In arguments there is a function
	    return (req, res, next) => {     //Return the function with the arguments req,res,next
        fn(req, res, next).catch(next);
     }
        }
