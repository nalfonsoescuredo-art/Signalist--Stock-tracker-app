"use client"

import {SubmitHandler, useForm} from "react-hook-form";

const SignUp  = () => {
    const {
        register,
        handleSubmit,
        control,
        formState: { errors, isSubmitting },
    } = useForm<SignUpFormData>({
        defaultValues: {
            fullName: '',
            email: '',
            password: '',
            country: 'US',
            investmentGoals: 'Growth',
            riskTolerance: 'Medium',
            preferredIndustry: 'Technology'
        },
        mode: 'onBlur'
    });

    const onSubmit: SubmitHandler<SignUpFormData> = async (data) => {
        try {
            console.log(data);
        } catch (e) {
            console.error(e);
        }
    };
    return (
        <>
            <h1 className="form-title">Sign Up & Personalize</h1>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                {/* inputs*/}

                <button type="submit" disabled={isSubmitting} className="yellow-btn w-full mt-5">
                    {isSubmitting ?"Creating account" :"Start your investing journey" }
                </button>
            </form>
        </>
    );
};

export default SignUp ;