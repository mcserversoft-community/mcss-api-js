/**
 * @interface AppResponse
 *   The response from the API
 */
export type AppResponse = {
    status: number
    data?: any
    error?: {
        message: string
    }
}
