export declare const SUBJECTS: {
    title: {
        uz: string;
        ru: string;
        en: string;
    };
    text: {
        uz: string;
        ru: string;
        en: string;
    };
    techTitle: {
        uz: string;
        ru: string;
        en: string;
    };
    items: ({
        title: {
            uz: string;
            ru: string;
            en: string;
        };
        text: {
            uz: string;
            ru: string;
            en: string;
        };
        art: string;
        image: string;
        details: {
            uz: string;
            ru: string;
            en: string;
        };
        facts: {
            value: {
                uz: string;
                ru: string;
                en: string;
            };
            label: {
                uz: string;
                ru: string;
                en: string;
            };
        }[];
        topics: {
            icon: string;
            title: {
                uz: string;
                ru: string;
                en: string;
            };
            text: {
                uz: string;
                ru: string;
                en: string;
            };
        }[];
        result: {
            uz: string;
            ru: string;
            en: string;
        };
    } & {
        plan: import("../plans/parse-plans.js").Plan;
    })[];
};
