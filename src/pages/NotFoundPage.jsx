import { Header } from '../components/Header'
export function NotFoundPage() {
    return (
        <>
            <Header />
            <div style={{ textAlign: 'center', marginTop: '100px' }}>
                <h1>404</h1>
                <p>Page not found</p>
            </div>
        </>
    );
}