import {render, screen, cleanup} from "@testing-library/react";
import {test, expect, afterEach} from "vitest";
import App from "./App";
import React from "react";

afterEach(()=>{
 cleanup()
})
test("render code step by step git hub actions", ()=>{
    render(<App/>);
    const heading = screen.getByRole("heading",{
        level:1,
        name: /Git hub actions/i
    });
    expect(heading).toBeInTheDocument()
})