import { useAuth } from "../../store/Auth";

export const Services = () => {
    const { servicesData } = useAuth();

    return (
       <>
        <h1 className="ser-title">Our Services Plan:</h1>
        <div className="grid-four--column sermain">
            {servicesData.map((curdata, index) => {
                return (
                    <div className="serdata">
                        <div className="img_div">
<img src="/images/service.png" alt="srviceImage"/>
                        </div>
                        <div key={index}  className="serdivdata">
                        <h1>{curdata.service}</h1>
                        <p>{curdata.description}</p>
                        <p>{curdata.provider}</p>
                        <p>{curdata.price}</p>
                    </div>
                    </div>
                );
            })}
        </div>
       </>
    );
};