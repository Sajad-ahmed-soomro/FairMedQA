from pydantic import BaseModel
from typing import List,Optional

class Source(BaseModel):
    title:str
    url:str

class AnswerRequest(BaseModel):
    question:str

class AnswerResponse(BaseModel):
    text:str
    sources:List[Source]
    biasScore:float
    confidence:float