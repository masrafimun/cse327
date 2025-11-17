

const Footer = () => {
    return (
        <div className="container mx-auto">
            <hr className="mt-25" />
            <div className="flex  justify-between sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10  text-sm ">

                <div className="hidden sm:block">
                    <h1 className="text-xl font-medium mb-5">NAME</h1>

                    <p className="hidden sm:block w-full md:w-2/3 text-gray-600">About</p>


                </div>

                <div>
                    <p className="text-xl font-medium mb-5">COMPANY</p>
                    <ul className="flex flex-col gap-1 text-gray-600">
                        <li>Home</li>
                        <li>About us</li>
                        <li>Delivery</li>
                        <li>Privacy Policy</li>
                    </ul>
                </div>

                <div>
                    <p className="text-xl font-medium mb-5">GET IN TOUCH</p>
                    <ul className="flex flex-col gap-1 text-gray-600">
                        <li>+88013000000</li>
                        <li>services@gmail.com</li>
                    </ul>
                </div>
            </div>

            <div>
                <hr />
                <p className="py-5 text-sm text-center">Copyright 2024@ -All Right Reserved </p>
            </div>
        </div>
    );
};

export default Footer;