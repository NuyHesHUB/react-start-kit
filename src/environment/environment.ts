/*=====================================================================*/
interface IEnv {
    profile : string,
    server  : string,
    apiUrl  : string
    // ...
    // ...
}
/*=====================================================================*/
const ENV = {
	TEST: 'TEST',
	DEV : 'DEV',
	QA  : 'QA', 
} as const;
/*=====================================================================*/
const _env: IEnv = {
	profile: import.meta.env.VITE_APP_ENVIRONMENT,
	server : import.meta.env.VITE_APP_SERVER,
	apiUrl : import.meta.env.VITE_APP_API_URL
} as const;
/*=====================================================================*/

/**
 * @description 실행환경체크1
 * @author Jayden
 * @since 2025-09-10
 * @version 1.0.0
 * @return {boolean}
 * @example
 * ```ts
 * { isEnv.TEST && <MyComponent> }
 * 
 * if (isEnv.TEST) { ... }
 * ```
 */
const isEnv = {
	TEST : _env.profile === ENV.TEST,
	DEV  : _env.profile === ENV.DEV,
	QA   : _env.profile === ENV.QA,
	get isTest() { return this.TEST; },
	get isDev () { return this.DEV;  },
	get isQA  () { return this.QA;   },
} as const;
/*=====================================================================*/

/**
 * @description 실행환경체크2
 * @author Jayden
 * @since 2025-09-10
 * @version 1.0.0
 * @return {boolean}
 * @example
 * ```ts
 * envCheck.is('DEV', 'QA')
 * envCheck.isNot('TEST')
 * ```
 */

const env = {
	is:    (...profiles: string[]) =>  profiles.includes(_env.profile),
	isNot: (...profiles: string[]) => !profiles.includes(_env.profile),
} as const;
/*=====================================================================*/

export {
	isEnv, 
	env,
};