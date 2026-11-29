import { Button, PageTop } from '../components/Editorial'
export default function NotFound() {
  return <><PageTop title="Page not found" summary="This page may have moved or been retired." />
    <div className="wrap actions content-pad"><Button href="/knowledge">Browse knowledge</Button><Button href="/" secondary>Go home</Button></div></>
}
