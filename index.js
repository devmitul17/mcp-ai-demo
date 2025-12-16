import clientcb from "./ai/client";

(async () => {
    console.log('start');
    const data = await clientcb("Can you get me the all details of Mr. Bartel?");
    console.log(data);
    console.log('end');
})();
